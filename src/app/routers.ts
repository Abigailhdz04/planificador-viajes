import { HomeComponent } from "./home/home.component";
import { LoginComponent } from "./login/login.component";
import { RegisterComponent } from "./register/register.component";
import { AuthGuard } from "./guards/auth.guard.services";
import { ViajeCreatorComponent } from "./creator/viaje.creator.component";
import { ViajeComponent } from "./creator/viaje/viaje.component";

export const appRoutes = [
    { path: '', component: HomeComponent, pathMatch: 'full', canActivate: [AuthGuard] },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'new', component: ViajeCreatorComponent, canActivate: [AuthGuard] },
    { path: 'viaje/:id', component: ViajeComponent, canActivate: [AuthGuard] }
];
