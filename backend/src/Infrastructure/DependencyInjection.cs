using Application.Interfaces;
using Infrastructure.Auth;
using Infrastructure.Persistence;
using Infrastructure.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var jwtSection = configuration.GetSection(JwtOptions.SectionName);
        var jwtOptions = new JwtOptions
        {
            Issuer = jwtSection[nameof(JwtOptions.Issuer)] ?? string.Empty,
            Audience = jwtSection[nameof(JwtOptions.Audience)] ?? string.Empty,
            Key = jwtSection[nameof(JwtOptions.Key)] ?? string.Empty,
            ExpiryMinutes = int.TryParse(jwtSection[nameof(JwtOptions.ExpiryMinutes)], out var expiryMinutes)
                ? expiryMinutes
                : 60
        };
        services.AddSingleton(Options.Create(jwtOptions));

        services.AddDbContext<AppDbContext>(options =>
            options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

        services.AddScoped<IUserRepository, UserRepository>();
        services.AddScoped<ITokenService, JwtTokenService>();

        return services;
    }
}
