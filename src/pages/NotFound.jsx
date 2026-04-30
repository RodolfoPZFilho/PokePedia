import { Link } from 'react-router-dom';
import StatusMessage from '../components/StatusMessage.jsx';

export default function NotFound() {
  return (
    <div className="page">
      <StatusMessage
        title="Página não encontrada"
        message="A rota acessada não existe na PokéPedia."
        action={<Link className="button-link" to="/">Voltar ao catálogo</Link>}
      />
    </div>
  );
}
