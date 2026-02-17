import { NasaService } from './services/nasa.service';

export class AppComponent implements OnInit {
  seccionActual: string = 'dragonball';
  datosNasa: any = null;

  constructor(private api: ApiService, private nasa: NasaService) {}

  ngOnInit() {
    this.cargarPersonajes();
    this.cargarUbicacionYClima();
  }

  irA(seccion: string) {
    this.seccionActual = seccion;
    
    if (seccion === 'nasa' && !this.datosNasa) {
      this.nasa.getImagenDelDia().subscribe(res => {
        this.datosNasa = res;
      });
    }
  }
}