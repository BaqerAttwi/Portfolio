import { capabilities } from '../data/profile';
import { Reveal } from '../components/UI';
import '../styles/services.css';

function CodeEditor() {
  return <div className="service-editor" aria-hidden="true">
    <div className="editor-bar"><i /><i /><i /><span>app.js</span></div>
    <div className="editor-code">
      <code><b>const</b> app = <em>createApp</em>();</code>
      <code>app.<em>use</em>(<b>auth</b>);</code>
      <code>app.<em>get</em>(<q>/api</q>, serve);</code>
      <code>app.<em>listen</em>();<i className="service-cursor" /></code>
    </div>
  </div>;
}

function DeployTerminal() {
  return <div className="service-terminal mono" aria-hidden="true">
    <span><i>$</i> deploy --prod</span>
    <span className="terminal-live">✓ live</span>
  </div>;
}

function InfrastructureStatus() {
  return <ul className="service-status mono" aria-hidden="true">
    {['Network', 'Mail', 'Security'].map(label => <li key={label}><i /><span>{label}</span><small>Online</small></li>)}
  </ul>;
}

function AutomationFlow() {
  return <div className="service-flow mono" aria-hidden="true">
    <span>Event</span><i /><span>Rule</span><i /><span>Sync</span>
  </div>;
}

function PythonTable() {
  return <div className="service-transform mono" aria-hidden="true">
    <table>
      <caption>Excel rows</caption>
      <tbody><tr><td>Role</td><td>Region</td></tr><tr><td>Sales</td><td>Beirut</td></tr></tbody>
    </table>
    <span className="transform-arrow">→</span>
    <table>
      <caption>Output</caption>
      <tbody><tr><td>Report</td></tr><tr><td>Sales report</td></tr></tbody>
    </table>
  </div>;
}

const visuals = {
  web: CodeEditor,
  devops: DeployTerminal,
  infrastructure: InfrastructureStatus,
  automation: AutomationFlow,
  python: PythonTable,
};

export default function Capabilities() {
  return <div className="service-bento">
    {capabilities.map(({ id, title, description, stack }, index) => {
      const Visual = visuals[id];
      return <Reveal key={id} className={'bento-cell bento-' + id} delay={index * 0.1}>
        <article className="bento-card">
          <div className="bento-visual"><Visual /></div>
          <div className="bento-content">
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="bento-tags" aria-label="Technologies">{stack.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>
      </Reveal>;
    })}
  </div>;
}