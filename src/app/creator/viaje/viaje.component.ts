import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import { IActividad } from "../../structures/actividad";
import { IViaje } from "../../structures/viaje";
import { ActividadesService } from "../../services/actividades.services";
import { ViajesService } from "../../services/viajes.services";
import { animate, query, stagger, style, transition, trigger } from "@angular/animations";

@Component({
    selector: "viaje",
    templateUrl: "viaje.component.html",
    animations: [
        trigger('enterState', [
            transition('* => *', [
                query('actividad-card', [
                    style({
                        opacity: 0, transform: 'translateX(-100%)'
                    }),
                    stagger(50, [
                        animate('200ms ease', style({ opacity: 1, transform: 'translateX(0%)' }))
                    ])
                ], { optional: true })
            ])
        ])
    ]
})
export class ViajeComponent implements OnInit {
    public viajeId!: string;
    public viaje$!: Observable<IViaje | undefined>;
    public actividades!: Observable<IActividad[]>;

    trackActividadObjects = (index: number, obj: IActividad): string => obj.id!;

    constructor(
        private route: ActivatedRoute,
        private actividadesService: ActividadesService,
        private viajesService: ViajesService
    ) { }

    ngOnInit(): void {
        this.viajeId = this.route.snapshot.params.id;
        this.viaje$ = this.viajesService.getById(this.viajeId);
        this.actividades = this.actividadesService.getFromViaje(this.viajeId);
    }
}

