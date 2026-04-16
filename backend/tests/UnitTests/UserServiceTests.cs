using Application.DTOs;
using Application.Interfaces;
using Application.Services;
using Domain.Entities;

namespace UnitTests;

public class UserServiceTests
{
    private readonly InMemoryUserRepository _repository = new();
    private readonly IUserService _service;

    public UserServiceTests()
    {
        _service = new UserService(_repository);
    }

    [Fact]
    public async Task CreateAsync_ShouldPersistAndReturnCreatedUser()
    {
        var request = new CreateUserRequest
        {
            FirstName = "Jane",
            LastName = "Doe",
            Email = "jane.doe@example.com"
        };

        var created = await _service.CreateAsync(request, CancellationToken.None);

        Assert.NotEqual(Guid.Empty, created.Id);
        Assert.Equal(request.FirstName, created.FirstName);
        Assert.Equal(request.LastName, created.LastName);
        Assert.Equal(request.Email, created.Email);
    }

    [Fact]
    public async Task UpdateAsync_ShouldReturnNull_WhenUserDoesNotExist()
    {
        var result = await _service.UpdateAsync(Guid.NewGuid(), new UpdateUserRequest
        {
            FirstName = "Not",
            LastName = "Found",
            Email = "not.found@example.com"
        }, CancellationToken.None);

        Assert.Null(result);
    }
}

internal sealed class InMemoryUserRepository : IUserRepository
{
    private readonly List<User> _users = [];

    public Task<IReadOnlyList<User>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return Task.FromResult((IReadOnlyList<User>)_users.OrderByDescending(x => x.CreatedAtUtc).ToList());
    }

    public Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return Task.FromResult(_users.FirstOrDefault(u => u.Id == id));
    }

    public Task<User?> GetByEmailAsync(string email, CancellationToken cancellationToken = default)
    {
        return Task.FromResult(_users.FirstOrDefault(u => u.Email == email));
    }

    public Task AddAsync(User user, CancellationToken cancellationToken = default)
    {
        _users.Add(user);
        return Task.CompletedTask;
    }

    public Task UpdateAsync(User user, CancellationToken cancellationToken = default)
    {
        var existing = _users.FirstOrDefault(x => x.Id == user.Id);
        if (existing is null)
        {
            return Task.CompletedTask;
        }

        existing.FirstName = user.FirstName;
        existing.LastName = user.LastName;
        existing.Email = user.Email;
        return Task.CompletedTask;
    }

    public Task DeleteAsync(User user, CancellationToken cancellationToken = default)
    {
        _users.Remove(user);
        return Task.CompletedTask;
    }
}
