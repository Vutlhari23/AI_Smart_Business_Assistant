from fastapi import FastAPI
import uvicorn

app= FastAPI()


@app.get("/")
def home():
      return {"message" : " I want to test if you run"}

if __name__== "__main__":
      uvicorn.run(app,host="127.0.0.1",port=8000)
