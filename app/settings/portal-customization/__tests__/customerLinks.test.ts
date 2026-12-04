import { describe, expect, it } from 'vitest';
import { customerMessage, devicesLink, plansLink } from '../CustomerLinksSection';

describe('customer links', () => {
  it('builds the plans link from the router identity', () => {
    expect(plansLink('Router-1582')).toMatch(/\/\?router=Router-1582$/);
    expect(plansLink('ROYALE #4')).toMatch(/\?router=ROYALE%20%234$/);
  });

  it('builds the device page link on the dashboard origin', () => {
    expect(devicesLink('https://bitwavetechnologies.com/', 'Router-1582'))
      .toBe('https://bitwavetechnologies.com/r/Router-1582/share');
  });

  it('adds the help number only when there is one', () => {
    expect(customerMessage('P', 'D', '+254700000000')).toContain('Help: +254700000000');
    expect(customerMessage('P', 'D', '  ')).not.toContain('Help:');
    expect(customerMessage('P', 'D', null)).toContain('P\n');
  });
});
