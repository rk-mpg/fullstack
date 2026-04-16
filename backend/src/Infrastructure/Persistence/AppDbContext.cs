using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Infrastructure.Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        var userBuilder = modelBuilder.Entity<User>();
        userBuilder.ToTable("Users");
        userBuilder.HasKey(x => x.Id);
        userBuilder.Property(x => x.FirstName).HasMaxLength(100).IsRequired();
        userBuilder.Property(x => x.LastName).HasMaxLength(100).IsRequired();
        userBuilder.Property(x => x.Email).HasMaxLength(200).IsRequired();
        userBuilder.Property(x => x.CreatedAtUtc).IsRequired();
        userBuilder.HasIndex(x => x.Email).IsUnique();
    }
}
