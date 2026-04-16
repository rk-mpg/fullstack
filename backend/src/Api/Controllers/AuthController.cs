using Application.DTOs;
using Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(ITokenService tokenService, IConfiguration configuration) : ControllerBase
{
    [AllowAnonymous]
    [HttpPost("login")]
    public ActionResult<AuthResponse> Login([FromBody] LoginRequest request)
    {
        var configuredUsername = configuration["Auth:Username"] ?? "admin";
        var configuredPassword = configuration["Auth:Password"] ?? "change-me";

        if (request.Username != configuredUsername || request.Password != configuredPassword)
        {
            return Unauthorized(new { message = "Invalid credentials." });
        }

        var response = new AuthResponse
        {
            AccessToken = tokenService.GenerateToken(request.Username),
            ExpiresAtUtc = tokenService.GetTokenExpiryUtc()
        };

        return Ok(response);
    }
}
