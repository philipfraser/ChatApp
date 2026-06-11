import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Subject } from 'rxjs';
import { AuthService } from './auth.service'; // assume implemented to handle OAuth2 (Auth Code + PKCE)

@Injectable({ providedIn: 'root' })
export class ChatService {
  private hubConnection!: signalR.HubConnection;
  public messages$ = new Subject<{ user: string; message: string }>();

  constructor(private authService: AuthService) { }

  public async startConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('/chathub', {
        accessTokenFactory: async () => await this.authService.getAccessToken() // returns access token string
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection.on('ReceiveMessage', (user: string, message: string) =>
      this.messages$.next({ user, message })
    );

    try {
      await this.hubConnection.start();
    } catch (err) {
      console.error('SignalR connection error:', err);
    }
  }

  public sendMessage(user: string, message: string) {
    return this.hubConnection.invoke('SendMessage', user, message);
  }

  public stopConnection() {
    return this.hubConnection?.stop();
  }
}
