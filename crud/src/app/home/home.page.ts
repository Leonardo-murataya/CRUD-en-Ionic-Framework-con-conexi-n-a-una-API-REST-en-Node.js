import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Usuario, UsuariosService } from '../usuarios';
import { AlertController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, ReactiveFormsModule],
})
export class HomePage implements OnInit {
  usuarios: Usuario[] = [];
  usuarioForm: FormGroup;
  editando = false;

  constructor(
    private usuariosService: UsuariosService,
    private fb: FormBuilder,
    private alertController: AlertController
  ) {
    this.usuarioForm = this.fb.group({
      id: [null],
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      usuario: ['', [Validators.required, Validators.minLength(4)]],
      contrasena: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.mostrarAlerta('Error', 'No se pudieron cargar los usuarios');
      },
    });
  }

  onSubmit() {
    if (this.usuarioForm.valid) {
      const usuario = this.usuarioForm.value;

      if (this.editando) {
        this.usuariosService.editarUsuario(usuario).subscribe({
          next: () => {
            this.cargarUsuarios();
            this.resetForm();
            this.mostrarAlerta('Éxito', 'Usuario actualizado correctamente');
          },
          error: (error) => {
            console.error('Error al editar usuario:', error);
            this.mostrarAlerta('Error', 'No se pudo editar el usuario');
          },
        });
      } else {
        this.usuariosService.agregarUsuario(usuario).subscribe({
          next: () => {
            this.cargarUsuarios();
            this.resetForm();
            this.mostrarAlerta('Éxito', 'Usuario agregado correctamente');
          },
          error: (error) => {
            console.error('Error al agregar usuario:', error);
            this.mostrarAlerta('Error', 'No se pudo agregar el usuario');
          },
        });
      }
    }
  }

  editarUsuario(usuario: Usuario) {
    this.editando = true;
    this.usuarioForm.patchValue(usuario);
  }

  async eliminarUsuario(id: number) {
    const alert = await this.alertController.create({
      header: 'Confirmar eliminación',
      message: '¿Está seguro que desea eliminar este usuario?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Eliminar',
          handler: () => {
            this.usuariosService.eliminarUsuario(id).subscribe({
              next: () => {
                this.cargarUsuarios();
                this.mostrarAlerta('Éxito', 'Usuario eliminado correctamente');
              },
              error: (error) => {
                console.error('Error al eliminar usuario:', error);
                this.mostrarAlerta('Error', 'No se pudo eliminar el usuario');
              },
            });
          },
        },
      ],
    });

    await alert.present();
  }

  resetForm() {
    this.editando = false;
    this.usuarioForm.reset();
  }

  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK'],
    });

    await alert.present();
  }
}
