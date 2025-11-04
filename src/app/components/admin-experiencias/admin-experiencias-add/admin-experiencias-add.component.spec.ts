import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminExperienciasAddComponent } from './admin-experiencias-add.component';

describe('AdminExperienciasAddComponent', () => {
  let component: AdminExperienciasAddComponent;
  let fixture: ComponentFixture<AdminExperienciasAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminExperienciasAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminExperienciasAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
