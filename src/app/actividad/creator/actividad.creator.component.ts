import { Component, OnInit, Input } from "@angular/core";
import { IStatus, IActividad } from "../../structures/actividad";
import { ActividadesService } from "../../services/actividades.services";
import { animate, state, style, transition, trigger } from "@angular/animations";

@Component({
    selector: 'actividad-creator',
    templateUrl: 'actividad.creator.component.html',
    animations: [
        trigger('openClose', [
            state('collapsed, void', style({ height: '0px' })),
            state('expanded', style({ height: '*' })),
            transition('collapsed <=> expanded', [
                animate(300, style({ height: '*' })),
                animate(300)
            ])
        ])
    ]
})
export class ActividadCreatorComponent implements OnInit {
    @Input() id!: string;
    public formState: string = 'collapsed';
    public actividad: IActividad = { content: '', status: IStatus.Created };

    constructor(private actividades: ActividadesService) { }

    ngOnInit(): void {
    }

    save() {
        if (!this.actividad.content.trim()) return;
        this.actividades.add(this.id, this.actividad).then(() => {
            this.actividad = { content: '', status: IStatus.Created };
        });
    }

    toggleForm() {
        this.formState = (this.formState === 'collapsed') ? 'expanded' : 'collapsed';
    }

    label() {
        return (this.formState === 'collapsed') ? 'Agregar actividad o artículo' : 'Ocultar formulario';
    }

    icon() {
        return (this.formState === 'collapsed') ? 'fa-plus' : 'fa-caret-up';
    }
}

