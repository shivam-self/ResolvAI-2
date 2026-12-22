import pytest


@pytest.mark.asyncio
async def test_system_health_admin_sees_status(async_client, admin_auth_headers):
    res = await async_client.get("/api/settings/system-health", headers=admin_auth_headers)
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "healthy"
    assert data["database"]["ok"] is True
    assert isinstance(data["tickets_total"], int)
    assert "configured" in data["ai_provider"]


@pytest.mark.asyncio
async def test_system_health_blocked_for_non_admin(async_client, user_auth_headers, employee_auth_headers):
    assert (await async_client.get("/api/settings/system-health", headers=user_auth_headers)).status_code == 403
    assert (await async_client.get("/api/settings/system-health", headers=employee_auth_headers)).status_code == 403
