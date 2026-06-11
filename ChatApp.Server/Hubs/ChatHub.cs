using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;

namespace ChatApp.Server.Hubs
{
    [Authorize]
    public class ChatHub : Hub
    {
        public async Task SendMessage(string user, string message)
        {
            // Minimal validation
            //TODO: Add more robust validation and error handling
            if (string.IsNullOrWhiteSpace(user) || string.IsNullOrWhiteSpace(message))
                return;

            await Clients.All.SendAsync("ReceiveMessage", user, message);
        }
    }
}
