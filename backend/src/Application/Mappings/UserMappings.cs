using Application.DTOs;
using Domain.Entities;

namespace Application.Mappings;

public static class UserMappings
{
    public static UserDto ToDto(this User user)
    {
        return new UserDto
        {
            Id = user.Id,
            FirstName = user.FirstName,
            LastName = user.LastName,
            Email = user.Email,
            CreatedAtUtc = user.CreatedAtUtc
        };
    }
}
