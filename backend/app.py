from flask import Flask
from flask_cors import CORS
from routes.chat import chat_bp
from dotenv import load_dotenv
load_dotenv()


app = Flask(__name__)
CORS(app)
app.register_blueprint(chat_bp)
@app.route("/")
def home():
    return {"status": "RAG backend running"}

if __name__ == "__main__":
    app.run(debug=True)
