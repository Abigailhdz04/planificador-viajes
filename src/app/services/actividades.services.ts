import { Injectable } from "@angular/core";
import { AngularFirestore, AngularFirestoreCollection, DocumentChangeAction } from "@angular/fire/firestore";
import { IActividad } from "../structures/actividad";
import * as firebase from 'firebase';
import { Observable } from "rxjs";
import { map, share, shareReplay } from "rxjs/operators";

@Injectable()
export class ActividadesService {
    private collection!: AngularFirestoreCollection<IActividad>;
    private viajeId!: string;
    private ref!: Observable<DocumentChangeAction<IActividad>[]>;
    private pendingCounts = new Map<string, Observable<number>>();

    constructor(private afs: AngularFirestore) { }

    setCollection(viajeId: string) {
        this.viajeId = viajeId;
        this.collection = this.afs.collection('viajes')
            .doc(viajeId)
            .collection('actividades', (ref) => {
                return ref.where('status', '==', 0);
            });
        this.ref = this.collection.snapshotChanges().pipe(share());
    }

    getFromViaje(viajeId: string): Observable<IActividad[]> {
        if (!this.collection || this.viajeId != viajeId) {
            this.setCollection(viajeId);
        }
        return this.ref.pipe(
            map(action => {
                const items = action.map(item => {
                    const data = item.payload.doc.data() as IActividad;
                    const id = item.payload.doc.id;
                    return { ...data, id } as IActividad;
                });

                // Orden cronológico: primero las actividades con fecha más próxima
                return items.sort((a, b) => {
                    const timeA = this.getTimestamp(a.deadline);
                    const timeB = this.getTimestamp(b.deadline);
                    return timeA - timeB;
                });
            })
        );
    }

    getPendingCount(viajeId: string): Observable<number> {
        if (!this.pendingCounts.has(viajeId)) {
            const count$ = this.afs.collection('viajes')
                .doc(viajeId)
                .collection('actividades', ref => ref.where('status', '==', 0))
                .valueChanges()
                .pipe(
                    map(items => items.length),
                    shareReplay(1)
                );
            this.pendingCounts.set(viajeId, count$);
        }
        return this.pendingCounts.get(viajeId)!;
    }

    add(viajeId: string, actividad: IActividad): Promise<any> {
        if (!this.collection || this.viajeId != viajeId) this.setCollection(viajeId);
        const createdAt = firebase.firestore.FieldValue.serverTimestamp();
        actividad.createdAt = createdAt;
        return this.collection.add(actividad);
    }

    update(viajeId: string, actividad: IActividad): Promise<void> {
        if (!this.collection || this.viajeId !== viajeId) this.setCollection(viajeId);
        return this.collection.doc(actividad.id!).update({ status: actividad.status });
    }

    private getTimestamp(deadline: any): number {
        if (!deadline) return Number.MAX_SAFE_INTEGER;
        const date = typeof deadline.toDate === 'function' ? deadline.toDate() : new Date(deadline);
        return isNaN(date.getTime()) ? Number.MAX_SAFE_INTEGER : date.getTime();
    }
}

