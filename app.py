from flask import Flask, jsonify, request
from flask_cors import CORS

import numpy as np
import pickle

app = Flask(__name__)
CORS(app)

try:
    with open("model.pkl", "rb") as f:
        model = pickle.load(f)
    with open("scaler.pkl", "rb") as f:
        scaler = pickle.load(f)
    with open("features.pkl", "rb") as f:
        FEATURES = pickle.load(f)

except Exception as e:
    print(e)
    model, scaler, FEATURES = None, None, []

@app.route("/api/predict", methods=["POST"])
def api_predict():
    try:
        if model is None or scaler is None:
            return jsonify({"error": "Model hoặc scaler chưa được tải."}), 500

        data = request.get_json()
        if not data:
            return jsonify({"error": "Không có dữ liệu JSON nào được gửi lên."}), 400

        values = [float(data[f]) for f in FEATURES]
        input_data = np.array(values).reshape(1, -1)

        scaled = scaler.transform(input_data)

        prediction = model.predict(scaled)[0]
        probas = model.predict_proba(scaled)[0] if hasattr(model, "predict_proba") else [0, 0]

        return jsonify({
            "prediction": int(prediction),
            "confidence": round(float(max(probas)) * 100, 2),
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Chạy trực tiếp file py hoặc lệnh flask run
if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
