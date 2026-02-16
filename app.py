from flask import Flask, render_template, session, redirect, url_for, g, request
from forms import  RegisterForm, LoginForm
from flask_session import Session
from database import get_db, close_db
from functools import wraps
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import date

app = Flask(__name__)
app.teardown_appcontext(close_db)
app.config["SECRET_KEY"] = "password"
app.config["SESSION_PERMANENT"] =False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

@app.before_request
def logged_in_user():
    g.user = session.get("user_id", None)

def login_required(view):
    @wraps(view)
    def wrapped_view(**kwargs):
        if g.user is None:
            return redirect(url_for("login", next=request.url))
        return view(**kwargs)
    return wrapped_view

@app.route("/")
def index():
    
    user_id=session.get("user_id", " ")

    return render_template("main_page.html", user_id=user_id)

@app.route("/how_to_play")
def how_to_play():
    return render_template("how_to_play.html")



@app.route("/play_1")
@login_required
def play_1():
    return render_template("index.html")



@app.route("/login", methods=["GET", "POST"])
def login():

    formL = LoginForm()
    if formL.validate_on_submit():
        user_idL = formL.user_id.data
        passwordL = formL.password.data
        db= get_db()

        possible_clash = db.execute("""SELECT * FROM users
                                    WHERE user_id = ?;""", (user_idL, )).fetchone()

        if possible_clash is None:
            formL.user_id.errors.append("Sorry this user does not exist")

        elif not check_password_hash(possible_clash["password"], passwordL):
            formL.password.errors.append("Sorry, it looks like this password is incorrect")

        else:
            session.clear()
            session ["user_id"] = user_idL
            next_page = request.args.get("next")
            print(next_page)
            if not next_page:
                next_page = url_for("index")
            return redirect(next_page)
        
    return render_template("login.html", formL = formL)

@app.route("/logout")
@login_required
def logout():

    session.clear()
    return redirect(url_for("index"))

@app.route("/register", methods=["GET", "POST"])
def register():
    formR = RegisterForm()
    if formR.validate_on_submit():
        user_idR = formR.user_id.data
        passwordR = formR.password.data
        passwordR2 = formR.password2.data
        db= get_db()

        possible_clash = db.execute("""SELECT * FROM users
                                    WHERE user_id = ?;""", (user_idR, )).fetchone()

        if possible_clash is not None:
            formR.user_id.errors.append("Sorry this user id is already taken")
        else:
            db.execute("""INSERT INTO users (user_id, password)
                    VALUES(?,?);""", (user_idR, generate_password_hash(passwordR)))
            db.commit()
            return redirect(url_for("login"))
        
        
    return render_template("register.html", formR = formR)
