import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AppComponent } from './base/app.component';
import { HomeComponent } from './home/home.component';
import { TransferHttpCacheModule } from '@nguniversal/common';

import { environment } from '../environments/environment';
import { appRoutes } from './routers';
import { AngularFireModule } from '@angular/fire';

import { AngularFirestoreModule } from '@angular/fire/firestore';
import { AngularFireAuthModule } from '@angular/fire/auth';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { AuthService } from './services/auth.services';
import { AuthGuard } from './guards/auth.guard.services';
import { UserService } from './services/user.service';
import { ViajeCreatorComponent } from './creator/viaje.creator.component';
import { FormsModule } from '@angular/forms';
import { ViajesService } from './services/viajes.services';
import { ViajeComponent } from './creator/viaje/viaje.component';
import { ActividadCreatorComponent } from './actividad/creator/actividad.creator.component';
import { ActividadesService } from './services/actividades.services';
import { ActividadCardComponent } from './actividad/card/actividad.card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
import { ServiceWorkerModule } from '@angular/service-worker';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    RegisterComponent,
    ViajeCreatorComponent,
    ViajeComponent,
    ActividadCreatorComponent,
    ActividadCardComponent
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'my-app' }),
    BrowserAnimationsModule,
    RouterModule.forRoot(appRoutes),
    TransferHttpCacheModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFirestoreModule,
    AngularFireAuthModule,
    FormsModule,
    OwlDateTimeModule,
    OwlNativeDateTimeModule,
    ServiceWorkerModule.register('/planificador-sw.js', { enabled: environment.production })
  ],
  providers: [AuthService, AuthGuard, UserService, ViajesService, ActividadesService],
  bootstrap: [AppComponent]
})
export class AppModule { }
