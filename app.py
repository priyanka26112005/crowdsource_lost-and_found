from flask import Flask, render_template, request, redirect, url_for, session, jsonify
from models import db, User, Message
from cryptography.fernet import Fernet
from flask_socketio import SocketIO, emit, join_room

app = Flask(__name__)
app.secret_key = 'supersecretkey'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///lostfound.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Encryption key (store safely!)
key = Fernet.generate_key()
fernet = Fernet(key)

with app.app_context():
    db.create_all()

# Initialize SocketIO
socketio = SocketIO(app, cors_allowed_origins="*")

# ----------- Routes -----------------
@app.route('/')
def home():
    if 'user_id' in session:
        return redirect(url_for('chat'))
    return redirect(url_for('login'))

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        if User.query.filter_by(username=username).first():
            return "User already exists!"
        user = User(username=username, password=password)
        db.session.add(user)
        db.session.commit()
        return redirect(url_for('login'))
    return render_template('register.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        user = User.query.filter_by(username=username, password=password).first()
        if user:
            session['user_id'] = user.id
            session['username'] = user.username
            return redirect(url_for('chat'))
        return "Invalid credentials!"
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

@app.route('/chat')
def chat():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    users = User.query.filter(User.id != session['user_id']).all()
    return render_template('chat.html', users=users, current_user=session['user_id'])

# ---------- API to send message ----------
@app.route('/send_message', methods=['POST'])
def send_message():
    if 'user_id' not in session:
        return jsonify({"error":"Unauthorized"}), 401

    data = request.get_json()
    sender = session['user_id']
    receiver = int(data['receiver_id'])
    content = data['content']

    encrypted = fernet.encrypt(content.encode())
    msg = Message(sender_id=sender, receiver_id=receiver, content=encrypted)
    db.session.add(msg)
    db.session.commit()
    return jsonify({"status":"Message sent!"})

# ---------- API to get messages ----------
@app.route('/get_messages/<int:receiver_id>')
def get_messages(receiver_id):
    if 'user_id' not in session:
        return jsonify({"error":"Unauthorized"}), 401

    user1 = session['user_id']
    user2 = receiver_id
    msgs = Message.query.filter(
        ((Message.sender_id==user1)&(Message.receiver_id==user2)) |
        ((Message.sender_id==user2)&(Message.receiver_id==user1))
    ).order_by(Message.timestamp).all()

    return jsonify([
        {
            "sender": m.sender_id,
            "content": fernet.decrypt(m.content).decode(),
            "time": m.timestamp.strftime("%H:%M")
        } for m in msgs
    ])

# ---------- Socket.IO events ----------
@socketio.on('join')
def handle_join(data):
    user_id = str(data['user_id'])
    join_room(user_id)

@socketio.on('send_message')
def handle_send_message(data):
    sender = session['user_id']
    receiver = int(data['receiver_id'])
    content = data['content']

    # Save encrypted message
    encrypted = fernet.encrypt(content.encode())
    msg = Message(sender_id=sender, receiver_id=receiver, content=encrypted)
    db.session.add(msg)
    db.session.commit()

    # Send message to receiver instantly
    emit('new_message', {
        'sender': sender,
        'receiver': receiver,
        'content': content,
        'time': msg.timestamp.strftime("%H:%M")
    }, room=str(receiver))

if __name__ == '__main__':
    # Use socketio.run instead of app.run
    socketio.run(app, debug=True)
