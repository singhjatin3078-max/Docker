from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Flask Backend is running"
    })


@app.route("/add", methods=["POST"])
def add_numbers():

    # Receive JSON data from frontend
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request data"}), 400

    try:
        num1 = float(data["num1"])
        num2 = float(data["num2"])

        # Add two numbers
        result = num1 + num2

        # Return result
        return jsonify({
            "num1": num1,
            "num2": num2,
            "result": result
        })

    except (TypeError, ValueError, KeyError):

        return jsonify({
            "error": "Please enter valid numbers"
        }), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)