import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminExperienciasPutComponent } from './admin-experiencias-put.component';

describe('AdminExperienciasPutComponent', () => {
  let component: AdminExperienciasPutComponent;
  let fixture: ComponentFixture<AdminExperienciasPutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminExperienciasPutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminExperienciasPutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
