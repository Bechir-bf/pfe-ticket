import { TicketEvent } from '../../../core/models/event.model';

import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { EventService } from '../../../core/services/event.service';

@Component({
  standalone: true,
  selector: 'app-evenement-detail',
  imports: [CommonModule, RouterModule],
  templateUrl: './evenement-detail.component.html',
  styleUrls: ['./evenement-detail.component.scss'],
})
export class EvenementDetailComponent implements OnInit {
  event?: TicketEvent;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly eventService: EventService,
    readonly auth: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.eventService.getEventById(id).subscribe({
      next: (data) => {
        this.event = data;
      },
      error: () => {
        this.event = undefined;
      },
    });

    /* Version Mock*/
    // constructor(private readonly route: ActivatedRoute,
    //             private readonly mockService: MockService) {}
    // )
    // ngOnInit(): void {
    //const id = Number(this.route.snapshot.paramMap.get('id'));

    //   this.MockService.getEvent(id).subscribe({
    //     next: e => (this.event = e),
    //     error: err => console.error('404 ou autre :',err)
    //   });
    //}
    //
  }
}
