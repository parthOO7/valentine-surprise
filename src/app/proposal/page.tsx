import { Metadata } from 'next';
import ProposalInteractive from './components/ProposalInteractive';

export const metadata: Metadata = {
  title: 'Will You Be My Valentine? - Valentine\'s Day 2026',
  description: 'A special Valentine\'s Day proposal.',
};

export default function ProposalPage() {
  return (
    <main className="min-h-screen">
      <ProposalInteractive />
    </main>
  );
}