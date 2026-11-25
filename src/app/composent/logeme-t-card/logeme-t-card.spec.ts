import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LogemeTCard } from './logeme-t-card';

describe('LogemeTCard', () => {
  let component: LogemeTCard;
  let fixture: ComponentFixture<LogemeTCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogemeTCard],
    }).compileComponents();

    fixture = TestBed.createComponent(LogemeTCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
