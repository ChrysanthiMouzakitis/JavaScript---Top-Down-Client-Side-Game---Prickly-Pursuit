from flask_wtf import FlaskForm
from wtforms import RadioField, StringField, SubmitField, PasswordField, DateField, IntegerField, SelectField, FloatField
from wtforms.validators import InputRequired, EqualTo, NumberRange

class LoginForm(FlaskForm):
    user_id = StringField("user id: ", validators=[InputRequired()])
    password = PasswordField("Password: ", validators=[InputRequired()])
    submit= SubmitField("Submit")


class RegisterForm(FlaskForm):
    user_id = StringField("user_id: ", validators=[InputRequired()])
    password = PasswordField("Password: ", validators=[InputRequired()])
    password2 = PasswordField("Re-enter Password: ", validators=[InputRequired(), EqualTo("password")])
    submit= SubmitField("Submit")
