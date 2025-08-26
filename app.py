from flask import Flask, render_template, request, jsonify
from utility import parse_resume_text_to_json
import json

app = Flask(__name__)

@app.route("/")
def index():
  return render_template("index.html")

@app.route("/create")
def create():
  email = request.args.get('email', '')
  return render_template("create.html", email=email)

@app.route("/generate_resume", methods=["POST"])
def generate_resume():
  resume_text = request.json.get('resume_text', '')
  parsed_data = parse_resume_text_to_json(resume_text)
  print(parsed_data)
  return jsonify(parsed_data)

if __name__ == "__main__":
  app.run(host="0.0.0.0", port=5000, debug=True) 