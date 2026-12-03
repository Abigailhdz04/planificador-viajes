import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AngularFirestore, AngularFirestoreCollection } from "@angular/fire/firestore";
import { AngularFireAuth } from "@angular/fire/auth";
import { IViaje } from "../structures/viaje";
import * as firebase from "firebase/app";
import "firebase/firestore";
import { filter, map, shareReplay, switchMap, take } from "rxjs/operators";

@Injectable()
export class ViajesService {
    public uid!: string;
    public list!: AngularFirestoreCollection<IViaje>;
    public viajes!: Observable<IViaje[]>;

    constructor(public afs: AngularFirestore, private afAuth: AngularFireAuth) {
        this.viajes = this.afAuth.authState.pipe(
            filter(user => !!user),
            switchMap(user => {
                this.uid = user!.uid;
                this.list = this.afs.collection('users').doc(this.uid).collection<IViaje>('viajes');
                return this.list.snapshotChanges();
            }),
            map(actions =>
                actions.map(item => {
                    const data = item.payload.doc.data() as IViaje;
                    const id = item.payload.doc.id;
                    return { id, ...data };
                })
            ),
            shareReplay(1)
        );
    }

    getById(viajeId: string): Observable<IViaje | undefined> {
        return this.afAuth.authState.pipe(
            filter(user => !!user),
            switchMap(user =>
                this.afs.collection('users').doc(user!.uid).collection('viajes').doc<IViaje>(viajeId).valueChanges()
            )
        );
    }

    add(viaje: IViaje): Promise<any> {
        const createdAt = firebase.firestore.FieldValue.serverTimestamp();
        viaje.createdAt = createdAt;

        if (this.list) {
            return this.list.add(viaje);
        }

        return this.afAuth.authState.pipe(
            filter(user => !!user),
            take(1)
        ).toPromise().then(user => {
            this.uid = user!.uid;
            this.list = this.afs.collection('users').doc(this.uid).collection<IViaje>('viajes');
            return this.list.add(viaje);
        });
    }
}

