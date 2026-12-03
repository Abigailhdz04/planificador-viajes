import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { IViaje } from '../structures/viaje';
import { ViajesService } from '../services/viajes.services';

@Component({
    selector: 'viaje-creator',
    templateUrl: 'viaje.creator.component.html'
})
export class ViajeCreatorComponent implements OnInit {

    public viaje: IViaje = {
        title: '',
        description: ''
    };

    constructor(private viajes: ViajesService, private router: Router) { }

    ngOnInit(): void {

    }

    save() {
        if (!this.viaje.title.trim()) return;
        this.viajes.add(this.viaje).then(() => {
            this.viaje = { title: '', description: '' };
            this.router.navigate(['/']);
        });
    }
}

