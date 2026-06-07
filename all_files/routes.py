import os
import re
import secrets
from PIL import Image
from flask import render_template, url_for, flash, redirect, request, jsonify
from all_files import app, db, bcrypt
from all_files.forms import RegistrationForm, LoginForm, UpdateAccountForm
from all_files.models import User
from flask_login import login_user, current_user, logout_user, login_required
from all_files.train_model import markov
from all_files.strength_checker import is_strong


# =========================================
# PASSWORD VALIDATION
# =========================================
def is_valid_password(password):

    # LENGTH
    if len(password) < 8:
        return False

    # UPPERCASE
    if not re.search(r'[A-Z]', password):
        return False

    # LOWERCASE
    if not re.search(r'[a-z]', password):
        return False

    # NUMBER
    if not re.search(r'[0-9]', password):
        return False

    # SPECIAL CHARACTER
    if not re.search(r'[^A-Za-z0-9]', password):
        return False

    # BAD PATTERNS
    if re.search(
        r'(123|abc|abcd|qwerty|password|1111|0000|aaaa)',
        password,
        re.IGNORECASE
    ):
        return False

    return True


# =========================================
# PASSWORD SUGGESTIONS
# =========================================
@app.route('/password_suggestions/<text>')
def password_suggestions(text):

    suggestions = []
    attempts = 0

    while len(suggestions) < 5 and attempts < 1000:

        # GENERATE USING USER PREFIX
        password = markov.generate_password(
            start_text=text
        )

        attempts += 1

        # ONLY STRONG PASSWORDS
        if (
            is_valid_password(password)
            and password not in suggestions
        ):

            suggestions.append(password)

    return jsonify({
        "suggestions": suggestions
    })


# =========================================
# GENERATE STRONG PASSWORDS
# =========================================
@app.route('/generate_passwords')
def generate_passwords():

    suggestions = []
    attempts = 0

    while len(suggestions) < 5 and attempts < 2000:

        password = markov.generate_password()

        attempts += 1

        # ONLY VALID PASSWORDS
        if (
            is_valid_password(password)
            and password not in suggestions
        ):

            suggestions.append(password)

    return jsonify({
        "passwords": suggestions
    })


# =========================================
# PASSWORD STRENGTH CHECKER
# =========================================
def check_strength(password):

    if is_valid_password(password):
        return "Strong"

    elif len(password) >= 6:
        return "Medium"

    else:
        return "Weak"


# =========================================
# API
# =========================================
@app.route('/check_password', methods=['POST'])
def check_password_api():

    data = request.get_json()

    password = data.get('password')

    strength = check_strength(password)

    return jsonify({
        "strength": strength
    })


# =========================================
# HOME
# =========================================
@app.route("/")
def home():

    return render_template("home.html")


@app.route("/about")
def about():

    return render_template(
        "about.html",
        title='About'
    )


@app.route("/mainpage")
def mainpage():

    return render_template("main_page.html")


# =========================================
# REGISTER
# =========================================
@app.route("/register", methods=['GET', 'POST'])
def register():

    if current_user.is_authenticated:

        return redirect(url_for('mainpage'))

    form = RegistrationForm()

    if form.validate_on_submit():

        hashed_pass = bcrypt.generate_password_hash(
            form.password.data
        ).decode('utf-8')

        user = User(
            username=form.username.data,
            email=form.email.data,
            password=hashed_pass
        )

        db.session.add(user)

        db.session.commit()

        flash(
            'Your account has been created!',
            'success'
        )

        return redirect(url_for('login'))

    return render_template(
        'register.html',
        title='Register',
        form=form
    )


# =========================================
# LOGIN
# =========================================
@app.route("/login", methods=['GET', 'POST'])
def login():

    if current_user.is_authenticated:

        return redirect(url_for('mainpage'))

    form = LoginForm()

    if form.validate_on_submit():

        user = User.query.filter_by(
            email=form.email.data
        ).first()

        if (
            user and
            bcrypt.check_password_hash(
                user.password,
                form.password.data
            )
        ):

            login_user(
                user,
                remember=form.remember.data
            )

            next_page = request.args.get('next')

            return redirect(next_page) if next_page else redirect(url_for('home'))

        else:

            flash(
                'Login Unsuccessful. Please check Email and password',
                'invalid'
            )

    return render_template(
        'login.html',
        title='Login',
        form=form
    )


# =========================================
# LOGOUT
# =========================================
@app.route("/logout")
@login_required
def logout():

    logout_user()

    return redirect(url_for('home'))


# =========================================
# PROFILE IMAGE
# =========================================
ALLOWED_EXTENSIONS = {
    'png',
    'jpg',
    'jpeg'
}


def allowed_file(filename):

    return (
        '.' in filename and
        filename.rsplit('.', 1)[1].lower()
        in ALLOWED_EXTENSIONS
    )


def save_picture(form_picture):

    os.makedirs(
        os.path.join(
            app.root_path,
            'static/profile_pics'
        ),
        exist_ok=True
    )

    random_hex = secrets.token_hex(8)

    _, f_ext = os.path.splitext(
        form_picture.filename
    )

    picture_fn = random_hex + f_ext

    picture_path = os.path.join(
        app.root_path,
        'static/profile_pics',
        picture_fn
    )

    output_size = (125, 125)

    i = Image.open(form_picture)

    i.thumbnail(output_size)

    i.save(picture_path)

    return picture_fn


# =========================================
# ACCOUNT
# =========================================
@app.route("/account", methods=['GET', 'POST'])
@login_required
def account():

    form = UpdateAccountForm()

    if form.validate_on_submit():

        if (
            form.picture.data and
            allowed_file(form.picture.data.filename)
        ):

            picture_file = save_picture(
                form.picture.data
            )

            current_user.image_file = picture_file

        current_user.username = form.username.data

        current_user.email = form.email.data

        db.session.commit()

        flash(
            'Your account has been updated!',
            'success'
        )

        return redirect(url_for('account'))

    elif request.method == 'GET':

        form.username.data = current_user.username

        form.email.data = current_user.email

    image_file = url_for(
        'static',
        filename='profile_pics/' +
        current_user.image_file
    )

    return render_template(
        'account.html',
        title='Account',
        image_file=image_file,
        form=form
    )


# =========================================
# START ANALYSIS
# =========================================
@app.route("/start")
def start_analysis():

    if not current_user.is_authenticated:

        flash(
            'Please login or register first to use this feature',
            'warning'
        )

        return redirect(url_for('login'))

    return redirect(url_for('mainpage'))