import { Component } from 'react';
export default class ErrorBoundary extends Component {
state = { error: null };
static getDerivedStateFromError(error) { return { error }; }
componentDidCatch(error, info) { console.error('ErrorBoundary:', error, info); }
render() {
if (this.state.error) {
return (<div style={{padding:32,fontFamily:'sans-serif',color:'#111',background:'#fff',minHeight:'100vh'}}><h1>Coś poszło nie tak</h1><p>Odśwież stronę. Jeśli problem się powtarza, spróbuj ponownie za chwilę.</p><button onClick={() => window.location.reload()}>Odśwież stronę</button><pre style={{whiteSpace:'pre-wrap',fontSize:12,color:'#900'}}>{String(this.state.error && (this.state.error.stack || this.state.error.message || this.state.error))}</pre></div>);
}
return this.props.children;
}
}
