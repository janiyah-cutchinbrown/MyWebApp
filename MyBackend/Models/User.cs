using System;

namespace MyBackend.Models 
{
	public class User
	{
		public int Id { get; set; }
		public string Name { get; set;} = "";
		public string Email { get; set; } = "";
		
		public DateTime CreatedAt { get; set; } 
		public DateTime UpdatedAt { get; set; }

		public string PasswordDigest { get; set; } = "";
	}
}

