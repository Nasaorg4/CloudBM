import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fruit-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fruit-menu.component.html',
  styleUrl: './fruit-menu.component.css'
})
export class FruitMenuComponent {
  fruits: string[] = ['Apple', 'Banana', 'Mango', 'Orange'];
}
