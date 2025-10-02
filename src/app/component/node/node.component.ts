import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-node',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './node.component.html',
  styleUrl: './node.component.scss'
})
export class NodeComponent {
  @Input() currentNode!: string;
  @Input() isRoot: boolean = false;
  @Input() input!: Record<string, string[]>;

  getChildren(parent: string): string[] {
    return this.input[parent] || [];
  }
}
