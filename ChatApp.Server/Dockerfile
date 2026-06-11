# VS fast-mode base (kept for local debugging)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 8080
EXPOSE 8081

# Build stage with Node (for Angular build + dotnet publish)
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
RUN apt-get update && apt-get install -y curl
RUN curl -sL https://deb.nodesource.com/setup_20.x | bash && apt-get install -y nodejs
RUN npm install -g @angular/cli
WORKDIR /src

# Copy project files first to leverage Docker cache for restore
COPY ["ChatApp.Server/ChatApp.Server.csproj", "ChatApp.Server/"]
COPY ["chatapp.client/chatapp.client.esproj", "chatapp.client/"]
RUN dotnet restore "./ChatApp.Server/ChatApp.Server.csproj"

# Copy remaining sources
COPY . .

# Optional: build the Angular production bundle and copy into server wwwroot
WORKDIR /src/chatapp.client
RUN npm install
RUN npm run build -- --configuration production
# copy built frontend into server wwwroot (adjust path to your Angular dist output)
RUN mkdir -p /src/ChatApp.Server/wwwroot && cp -r dist/* /src/ChatApp.Server/wwwroot/ || true

# Publish the .NET app
WORKDIR /src/ChatApp.Server
RUN dotnet publish "ChatApp.Server.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Final runtime image using the smaller ASP.NET runtime (use `base` if you prefer user/ports kept)
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=build /app/publish .
# Ensure ASP.NET listens on port 80 in container
ENV ASPNETCORE_URLS=http://+:80
EXPOSE 80
ENTRYPOINT ["dotnet", "ChatApp.Server.dll"]