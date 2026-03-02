using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using MyBackend.Data;
using MyBackend.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options => 
{
	options.AddPolicy("AllowReactApp",
		policy => policy.WithOrigins("http://localhost:5173")
				.AllowAnyMethod()
				.AllowAnyHeader());
});

builder.Services.AddDbContext<AppDbContext>(options => 
{
	options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection"));
});

var app = builder.Build();
app.UseCors("AllowReactApp");

using (var scope = app.Services.CreateScope())
{
	var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
	db.Database.Migrate();
}

var tasks = new List<TodoItem> {
	new(1, "Learn .NET", true),
	new(2, "Master React", false)
};

app.MapGet("/api/tasks", () => tasks);

app.MapPost("/api/tasks", (TodoItem newItem) =>
{
	tasks.Add(newItem);
	return Results.Created($"/api/tasks/{newItem.Id}", newItem);
});

app.MapPost("/api/users/signup", async (SignupRequest req, AppDbContext db) =>
{
    if (req.Password != req.Confirmation)
        return Results.BadRequest("Passwords do not match.");

    var emailExists = await db.Users.AnyAsync(u => u.Email == req.Email);
    if (emailExists)
        return Results.BadRequest("Email already exists.");

    var user = new User
    {
        Name = req.Name,
        Email = req.Email,
        CreatedAt = DateTime.UtcNow,
        UpdatedAt = DateTime.UtcNow
    };

    var hasher = new PasswordHasher<User>();
    user.PasswordDigest = hasher.HashPassword(user, req.Password);

    db.Users.Add(user);
    await db.SaveChangesAsync();

    return Results.Ok(new { user.Id, user.Name, user.Email });
});

app.Run();

record TodoItem(int Id, string Title, bool IsCompleted);
record SignupRequest(string Name, string Email, string Password, string Confirmation);



