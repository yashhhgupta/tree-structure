import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { NodeComponent } from '../node/node.component';

@Component({
  selector: 'app-tree',
  standalone: true,
  imports: [CommonModule, NodeComponent],
  templateUrl: './tree.component.html',
  styleUrl: './tree.component.scss',
})
export class TreeComponent implements OnInit {
  @Input() input!: Record<string, string[]>;
  parents: string[] = [];
  children: string[] = [];
  roots: string[] = [];

  ngOnInit() {
    this.parents = Object.keys(this.input);

    this.children = Object.values(this.input).flat();

    this.roots = this.parents.filter((parent) => {
      return !this.children.includes(parent);
    });
  }

}
