from sklearn.linear_model import LinearRegression
import numpy as np


def forecast(df):
    y = df["sales"]

    X = np.arange(len(y)).reshape(-1, 1)

    model = LinearRegression()
    model.fit(X, y)

    future = np.arange(len(y), len(y) + 7).reshape(-1, 1)

    preds = model.predict(future)

    return preds