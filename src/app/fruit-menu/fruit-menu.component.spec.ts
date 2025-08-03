import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FruitMenuComponent } from './fruit-menu.component';

describe('FruitMenuComponent', () => {
  let component: FruitMenuComponent;
  let fixture: ComponentFixture<FruitMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FruitMenuComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FruitMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
