import { invitation as cfg } from '../config/invitation';
import Reveal from '../components/Reveal';
import { Icon, LinkButton, SectionHead } from '../components/ui';
import { isFilled, T } from '../utils/text';

export default function Contact() {
  const { parents } = cfg;

  return (
    <section className="section section--tint contact">
      <SectionHead
        eyebrow="Contact"
        title="연락하기"
        intro={'궁금하신 점이나\n오시는 길에 도움이 필요하시면 연락 주세요.'}
      />
      <div className="contact__grid">
        {parents.map((p, i) => {
          const tel = isFilled(p.phone) ? p.phone.replace(/[^\d+]/g, '') : '';
          return (
            <Reveal key={i} delay={i * 80} className="contact__card">
              <p className="contact__role">
                <T>{p.role}</T>
              </p>
              <p className="contact__name">
                <T>{p.name}</T>
              </p>
              <div className="contact__actions">
                <LinkButton href={tel && `tel:${tel}`} variant="icon" icon={<Icon name="phone" size={18} />}>
                  <span className="sr-only">전화하기</span>
                </LinkButton>
                <LinkButton href={tel && `sms:${tel}`} variant="icon" icon={<Icon name="message" size={18} />}>
                  <span className="sr-only">문자하기</span>
                </LinkButton>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
