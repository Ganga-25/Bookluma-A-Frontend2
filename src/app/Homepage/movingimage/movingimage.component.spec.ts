import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovingimageComponent } from './movingimage.component';

describe('MovingimageComponent', () => {
  let component: MovingimageComponent;
  let fixture: ComponentFixture<MovingimageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovingimageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovingimageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
