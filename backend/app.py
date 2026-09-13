from flask import Flask, request, jsonify, render_template_string
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def helloworld():
    html_content = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>My First Flask Page</title>
    </head>
    <body>
        <h1>Hello World!</h1>
        <p>Welcome to my Flask web app.</p>
    </body>
    </html>
    """
    return render_template_string(html_content)

@app.route('/process', methods=['POST'])
def process_data():
    data = request.get_json()
    user_name=data.get('name','Guest')
    return jsonify({
	"status": "success",
	"message": f"Hello {data['name']}! Data received successfully."}),200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
