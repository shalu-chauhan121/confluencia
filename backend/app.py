from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle

app = Flask(__name__)
CORS(app)  # Enable requests from React

model = pickle.load(open('stacking_model.pkl', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json  # Dict of parameters
    values = [data[param] for param in sorted(data)]
    prediction = model.predict([values]).tolist()
    return jsonify({"result": prediction})

if __name__ == '__main__':
    app.run(debug=True)
