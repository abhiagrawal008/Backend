from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {
        "application": "Student API",
        "framework": "FastAPI",
        "status": "running",
        "sapid": "590014564",
        "location": "Dehradun",
    }


def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_students():
    response = client.get("/students")
    assert response.status_code == 200
    assert response.json() == [
        {"id": 1, "name": "Aarav", "course": "Backend Development"},
        {"id": 2, "name": "Diya", "course": "Backend Development"},
    ]


def test_unknown_route():
    response = client.get("/does-not-exist")
    assert response.status_code == 404
