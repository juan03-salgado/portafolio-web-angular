import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminExperienciasListComponent } from './admin-experiencias-list.component';

describe('AdminExperienciasListComponent', () => {
  let component: AdminExperienciasListComponent;
  let fixture: ComponentFixture<AdminExperienciasListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminExperienciasListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminExperienciasListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
