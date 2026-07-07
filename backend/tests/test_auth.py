import pytest

def test_register_user(client):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "test@example.com",
            "username": "testuser",
            "password": "securepassword123",
            "full_name": "Test User"
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"
    assert data["username"] == "testuser"
    assert "id" in data

def test_duplicate_registration(client):
    # First registration
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "test2@example.com",
            "username": "testuser2",
            "password": "securepassword123",
        },
    )

    # Attempt duplicate email
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "test2@example.com",
            "username": "anotheruser",
            "password": "securepassword123",
        },
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"]

    # Attempt duplicate username
    response = client.post(
        "/api/v1/auth/register",
        json={
            "email": "anotheremail@example.com",
            "username": "testuser2",
            "password": "securepassword123",
        },
    )
    assert response.status_code == 400
    assert "already taken" in response.json()["detail"]

def test_login_user(client):
    # Register a user first
    client.post(
        "/api/v1/auth/register",
        json={
            "email": "login@example.com",
            "username": "loginuser",
            "password": "securepassword123",
        },
    )

    # Login
    response = client.post(
        "/api/v1/auth/token",
        json={
            "email": "login@example.com",
            "password": "securepassword123",
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert "refresh_token" in data
    assert data["token_type"] == "bearer"

def test_invalid_login(client):
    response = client.post(
        "/api/v1/auth/token",
        json={
            "email": "nonexistent@example.com",
            "password": "wrongpassword",
        },
    )
    assert response.status_code == 401
    assert "Incorrect email or password" in response.json()["detail"]


def test_local_ai_assistant_fallback(client):
    response = client.post(
        "/api/v1/ai/assistant",
        json={
            "prompt": "Clean this dataset",
            "context": {
                "rows": 3,
                "columns": ["name", "age", "city"],
            },
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "suggestion" in data
    assert data["mode"] in {"local", "remote"}