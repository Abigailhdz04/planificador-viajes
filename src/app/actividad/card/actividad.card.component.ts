import { Component, Input, OnInit } from "@angular/core";
import { IActividad, IStatus } from "../../structures/actividad";
import { ActividadesService } from "../../services/actividades.services";
import { trigger, state, style, animate, transition } from "@angular/animations";
import * as moment from 'moment';
moment.locale('es');

@Component({
    selector: 'actividad-card',
    templateUrl: './actividad.card.component.html',
    animations: [
        trigger('statusAnimation', [
            state('0, void', style({
                transform: 'translateX(0)',
                opacity: 1
            })),
            state('1', style({
                transform: 'translateX(-100%)',
                opacity: 0
            })),
            transition('0 => 1', [
                animate(200, style({ transform: 'translateX(0)', opacity: 0 })),
                animate(200)
            ])
        ]),
        trigger('pressAnimation', [
            state('up, void', style({
                transform: 'translateX(0)'
            })),
            state('down', style({
                transform: 'translateX(-100px)'
            })),
            transition('up <=> down', [
                animate(100, style({ transform: 'translateX(0)' })),
                animate(100)
            ])
        ])
    ]
})
export class ActividadCardComponent implements OnInit {
    @Input() actividad!: IActividad;
    @Input() viajeId!: string;
    public press: string = 'up';

    public moment: any = moment;

    constructor(private actividadesS: ActividadesService) { }

    ngOnInit(): void {
    }

    formatDeadline(deadline: any): string {
        if (!deadline) return '';
        const date = typeof deadline.toDate === 'function' ? deadline.toDate() : new Date(deadline);
        if (isNaN(date.getTime())) return '';
        return `${moment(date).format('DD/MM/YYYY h:mm a')} (${moment(date).fromNow()})`;
    }

    completed() {
        this.actividad.status = IStatus.Completed;
        this.actividadesS.update(this.viajeId, this.actividad);
    }
}

