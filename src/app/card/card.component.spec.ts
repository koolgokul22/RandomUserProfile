import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { CardComponent } from './card.component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let el: HTMLElement;

  const user = {
    name: { title: 'Ms', first: 'Asha', last: 'Rao' },
    email: 'asha.rao@example.com',
    phone: '080-1234-5678',
    location: { state: 'Karnataka', country: 'India' },
    picture: { large: 'https://example.com/asha.jpg' },
    registered: { date: '2015-06-01T10:00:00.000Z' },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FontAwesomeModule],
      declarations: [CardComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    component.user = user;
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows the name, email, location and phone', () => {
    const text = el.textContent ?? '';
    expect(text).toContain('Asha');
    expect(text).toContain('Rao');
    expect(text).toContain('asha.rao@example.com');
    expect(text).toContain('Karnataka');
    expect(text).toContain('India');
    expect(text).toContain('080-1234-5678');
  });

  it('shows the profile picture', () => {
    const img = el.querySelector('img') as HTMLImageElement;
    expect(img.src).toBe('https://example.com/asha.jpg');
  });

  it('emits nextProfile when Next is clicked', () => {
    const spy = jasmine.createSpy('next');
    component.nextProfile.subscribe(spy);

    (el.querySelector('button') as HTMLButtonElement).click();

    expect(spy).toHaveBeenCalledTimes(1);
  });
});
