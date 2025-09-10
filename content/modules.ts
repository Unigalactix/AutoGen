import React from 'react';
import type { Concept, DiagramStep, Module, WorkspaceScenario, ArchitectureComponent } from '../types';
import { Agent } from '../types';

// --- Helper Components ---

// FIX: Replaced JSX with React.createElement to be compatible with .ts files.
const Icon: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  React.createElement('div', { className: "p-3 bg-indigo-500/20 rounded-lg mb-4 w-fit" }, children)
);

// --- Content Definitions ---

// FIX: Replaced JSX with React.createElement to be compatible with .ts files.
const CONCEPTS: Concept[] = [
  {
    icon: React.createElement(Icon, null, 
      React.createElement('svg', {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-6 w-6 text-indigo-300",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2
      }, React.createElement('path', {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
      }))
    ),
    title: 'Conversable Agents',
    description: 'The core of AutoGen. Agents are entities that can send and receive messages to and from other agents to solve tasks.',
  },
  {
    icon: React.createElement(Icon, null, 
      React.createElement('svg', {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-6 w-6 text-indigo-300",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2
      }, React.createElement('path', {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      }))
    ),
    title: 'User Proxy Agent',
    description: 'An agent that acts as a proxy for a human. It can solicit human input or execute code and return the results.',
  },
  {
    icon: React.createElement(Icon, null, 
      React.createElement('svg', {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-6 w-6 text-indigo-300",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2
      }, React.createElement('path', {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      }))
    ),
    title: 'Assistant Agent',
    description: 'A generic LLM-powered agent designed to act as an AI assistant. It writes Python code or text to solve a given task.',
  },
    {
    icon: React.createElement(Icon, null,
      React.createElement('svg', {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-6 w-6 text-indigo-300",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2
      }, React.createElement('path', {
        strokeLinecap: "round",
        strokeLinejoin: "round",
        d: "M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V4a2 2 0 012-2h8a2 2 0 012 2v4z"
      }))
    ),
    title: 'Group Chat',
    description: 'A more complex conversation mode where multiple agents can chat with each other, managed by a GroupChatManager.',
  },
];

const ARCHITECTURE_COMPONENTS: ArchitectureComponent[] = [
  { id: 'core', title: 'Core', description: 'The fundamental building blocks of AutoGen. It provides the essential abstractions for conversable agents, message handling, and the overall agent lifecycle.', gridArea: 'core' },
  { id: 'agentchat', title: 'AgentChat', description: 'This layer manages the flow of conversations between agents. It handles turn-taking logic, termination conditions, and the sequence of interactions in both two-agent and group chat scenarios.', gridArea: 'agentchat' },
  { id: 'extensions', title: 'Extensions', description: 'Official, pre-built functionalities that enhance agent capabilities. This includes tool integrations, memory modules, and other reusable components to accelerate development.', gridArea: 'extensions' },
  { id: 'yourextensions', title: 'Your Extensions', description: 'This represents the custom logic you build. You can create your own specialized tools, prompts, and agent subclasses that plug into the AutoGen framework.', gridArea: 'yourextensions' },
  { id: 'magentic-one', title: 'Magetic-One', description: 'An example of a pre-built application or a higher-level library that simplifies creating specific types of agents, often using Python type hints to define agent functions.', gridArea: 'magentic' },
  { id: 'yourapp', title: 'Your App Here', description: 'This is the final application you build. It orchestrates the agents and extensions you\'ve defined to solve a specific problem or perform a complex task.', gridArea: 'yourapp' },
  { id: 'studio', title: 'Studio', description: 'A UI-based tool for building, managing, and visualizing agent workflows. It provides a graphical interface to compose agent skills and see how they interact, lowering the barrier to entry.', gridArea: 'studio' },
  { id: 'bench', title: 'Bench', description: 'A tool for benchmarking and evaluating the performance of agents and multi-agent systems. It helps you test how your agents perform on specific tasks and compare different configurations.', gridArea: 'bench' },
];

const TWO_AGENT_DIAGRAM_STEPS: DiagramStep[] = [
  { from: Agent.User, to: Agent.UserProxy, message: "User provides a task: 'Plot a chart of NVDA and TESLA stock prices for the last year and save it to a file.'", activeAgent: Agent.User, },
  { from: Agent.UserProxy, to: Agent.Assistant, message: "The User Proxy Agent forwards the task to the Assistant Agent.", activeAgent: Agent.UserProxy, },
  { from: null, to: null, isThinking: true, activeAgent: Agent.Assistant, message: "Assistant Agent is thinking... It needs to write Python code to fetch data and plot the chart." },
  { from: Agent.Assistant, to: Agent.UserProxy, message: "Assistant Agent writes the Python code and sends it to the User Proxy Agent for execution.", activeAgent: Agent.Assistant, code: `import yfinance as yf\nimport matplotlib.pyplot as plt\n\nnvda = yf.download('NVDA', start='2023-01-01', end='2024-01-01')\ntesla = yf.download('TSLA', start='2023-01-01', end='2024-01-01')\n\nplt.figure(figsize=(10, 6))\nplt.plot(nvda['Close'], label='NVDA')\nplt.plot(tesla['Close'], label='TESLA')\nplt.title('Stock Prices (Last Year)')\nplt.xlabel('Date')\nplt.ylabel('Price (USD)')\nplt.legend()\nplt.grid(True)\nplt.savefig('stock_prices.png')\nprint("Chart saved to stock_prices.png")` },
  { from: null, to: null, isExecuting: true, activeAgent: Agent.UserProxy, message: "User Proxy Agent receives the code. It executes it in a secure environment because its configuration allows it (and no human input is required)." },
  { from: Agent.UserProxy, to: Agent.Assistant, message: "The code executes successfully. The User Proxy Agent sends the result (stdout: 'Chart saved to stock_prices.png') back to the Assistant.", activeAgent: Agent.UserProxy, code: `exitcode: 0\nSTDOUT:\nChart saved to stock_prices.png` },
  { from: null, to: null, isThinking: true, activeAgent: Agent.Assistant, message: "Assistant Agent receives the successful execution result. It determines the task is complete." },
  { from: Agent.Assistant, to: Agent.UserProxy, message: "The Assistant concludes the task and replies with the final answer.", activeAgent: Agent.Assistant, code: `TERMINATE` },
];

const HUMAN_INPUT_DIAGRAM_STEPS: DiagramStep[] = [
  { from: Agent.Assistant, to: Agent.UserProxy, message: "Assistant Agent suggests code to install the `yfinance` library.", activeAgent: Agent.Assistant, code: `pip install yfinance` },
  { from: null, to: null, activeAgent: Agent.UserProxy, message: "User Proxy Agent, configured with `human_input_mode='ALWAYS'`, receives the code. Instead of executing, it prompts the human for approval." },
  { from: Agent.UserProxy, to: Agent.User, message: "User is prompted: 'Do you want to execute this code? (y/n)'. The user reviews the code and types 'y'.", activeAgent: Agent.User },
  { from: null, to: null, isExecuting: true, activeAgent: Agent.UserProxy, message: "After receiving approval, the User Proxy Agent executes the code." },
  { from: Agent.UserProxy, to: Agent.Assistant, message: "Execution is successful. The result is sent back to the assistant, and the process continues.", activeAgent: Agent.UserProxy, code: `exitcode: 0\nSTDOUT:\nSuccessfully installed yfinance` },
];

const TERMINATION_DIAGRAM_STEPS: DiagramStep[] = [
  { from: Agent.UserProxy, to: Agent.Assistant, message: "The previous step was successful, and the task is now complete.", activeAgent: Agent.UserProxy },
  { from: null, to: null, activeAgent: Agent.Assistant, isThinking: true, message: "Assistant recognizes the task is finished and prepares to terminate the conversation." },
  { from: Agent.Assistant, to: Agent.UserProxy, message: "Assistant sends a 'TERMINATE' message to signal the end of the conversation.", activeAgent: Agent.Assistant, code: 'TERMINATE' },
  { from: null, to: null, activeAgent: Agent.UserProxy, message: "User Proxy Agent receives 'TERMINATE'. Because it's configured with `is_termination_msg`, the chat session ends here." },
];

const GROUP_CHAT_DIAGRAM_STEPS: DiagramStep[] = [
    { from: Agent.UserProxy, to: Agent.Assistant, message: "User task is passed to the Assistant: 'Find a bug in this Python code and suggest a fix.'", activeAgent: Agent.UserProxy, code: `def calculate_average(nums):\n  return sum(nums) / len(nums) -1 # Bug here` },
    { from: null, to: null, activeAgent: Agent.Assistant, isThinking: true, message: "Assistant Agent (Coder) analyzes the code and prepares a response." },
    { from: Agent.Assistant, to: Agent.Critic, message: "Assistant (Coder) suggests a fix and asks the Critic to review it.", activeAgent: Agent.Assistant, code: `def calculate_average(nums):\n  # Remove the '-1' to fix the bug\n  return sum(nums) / len(nums)`},
    { from: null, to: null, activeAgent: Agent.Critic, isThinking: true, message: "Critic agent reviews the code suggestion from the Coder." },
    { from: Agent.Critic, to: Agent.Assistant, message: "The Critic agrees with the fix and provides positive feedback.", activeAgent: Agent.Critic, code: `This looks correct. The unnecessary -1 has been removed. Good job.` },
    { from: Agent.Assistant, to: Agent.UserProxy, message: "The Coder, having received confirmation, provides the final, validated answer to the User Proxy.", activeAgent: Agent.Assistant, code: `TERMINATE` },
];

const AGENTS_CODE = `import autogen

# The most basic agent, not usually used directly
conversable_agent = autogen.ConversableAgent(
    name="basic_agent",
    llm_config=False, # Can be an LLM-powered or not
)

# An LLM-powered agent to act as an assistant
assistant = autogen.AssistantAgent(
    name="assistant",
    llm_config={"config_list": config_list}
)

# An agent that acts as a proxy for the human user
user_proxy = autogen.UserProxyAgent(
    name="user_proxy",
    human_input_mode="TERMINATE",
    code_execution_config={"work_dir": "coding"}
)`;

const CONFIG_MODELS_JSON = `[
    {
        "model": "gpt-4",
        "api_key": "YOUR_API_KEY"
    },
    {
        "model": "gpt-3.5-turbo",
        "api_key": "YOUR_OTHER_API_KEY",
        "base_url": "https://api.openai.com/v1"
    }
]`;

const CONFIG_MODELS_PYTHON = `import autogen

config_list = autogen.config_list_from_json(
    env_or_file="OAI_CONFIG_LIST",
    filter_dict={
        "model": ["gpt-4"] # Filter for specific models
    }
)

# The config_list is then passed to an agent's llm_config
llm_config = {
    "config_list": config_list,
    "cache_seed": 42 # for caching and reproducibility
}`;

const MULTIMODAL_CODE = `import autogen

# Example with a multimodal model like LLaVA
llava_agent = autogen.AssistantAgent(
    "llava_agent",
    llm_config={
        "config_list": [{
            "model": "llava",
            "base_url": "http://localhost:11434/v1",
            "api_key": "ollama",
        }],
        "temperature": 0
    }
)

user_proxy.initiate_chat(
    llava_agent,
    message="""What's in this image?
<img src="https://.../autogen_logo.png">""",
)`;

const TOOLS_CODE = `import autogen

# 1. Define your tool function
def get_weather(city: str) -> str:
    if "san francisco" in city.lower():
        return "Sunny with a chance of fog, 15°C"
    return f"Sorry, I don't have weather data for {city}."

# 2. Create your agents
assistant = autogen.AssistantAgent("assistant", ...)
user_proxy = autogen.UserProxyAgent("user_proxy", ...)

# 3. Register the tool for the assistant to use
# The assistant will automatically generate JSON arguments for the function
assistant.register_for_llm(name="get_weather", description="Get the weather for a city.")(get_weather)

# 4. Register the tool for the user proxy to execute
user_proxy.register_for_execution(name="get_weather")(get_weather)

# 5. Start the chat
user_proxy.initiate_chat(assistant, message="What's the weather in San Francisco?")
`;


const PROJECTS_SCENARIO: WorkspaceScenario = {
    id: 'projects1',
    title: 'Project: Research and Write a Blog Post',
    description: 'This scenario simulates a more complex project where a writer agent collaborates with a researcher agent to create a blog post. (Note: Tool usage is simplified for this simulation).',
    initialCode: `import autogen

# Hypothetical agents for a project
writer = autogen.AssistantAgent("writer", system_message="You are a blog post writer.")
researcher = autogen.AssistantAgent("researcher", system_message="You are a researcher who can find information.")
user_proxy = autogen.UserProxyAgent("user_proxy", code_execution_config=False)

# Group Chat Setup
groupchat = autogen.GroupChat(agents=[user_proxy, writer, researcher], messages=[], max_round=8)
manager = autogen.GroupChatManager(groupchat=groupchat)

# Start the project
user_proxy.initiate_chat(
    manager,
    message="Write a short blog post about the benefits of multi-agent systems."
)`,
    executionLog: [
        { agent: 'user_proxy', message: 'Write a short blog post about the benefits of multi-agent systems.' },
        { agent: 'manager -> writer', message: 'Okay writer, please start.' },
        { agent: 'writer', message: 'I need some key benefits first. Researcher, can you find 3 main benefits of multi-agent systems?' },
        { agent: 'manager -> researcher', message: 'Researcher, your turn.' },
        { agent: 'researcher', message: `Of course. The key benefits are: 1) Scalability, 2) Fault Tolerance, and 3) Specialization of agents.` },
        { agent: 'manager -> writer', message: 'Writer, you have the info.' },
        { agent: 'writer', message: 'Excellent. Here is a draft of the blog post...', code: `Title: The Power of Teamwork: 3 Benefits of Multi-Agent AI\n\n...(full blog post text)...`},
        { agent: 'manager -> user_proxy', message: `Here is the final draft. TERMINATE` },
    ]
};

// --- Module Structure ---

export const MODULES: Module[] = [
  {
    id: 'intro',
    title: 'Introduction & Installation',
    emoji: '👋',
    content: [
      { type: 'heading', text: 'What is AutoGen?' },
      { type: 'paragraph', text: 'AutoGen is a framework that enables building complex applications using multiple, conversable agents. These agents can work together to solve tasks, with or without human intervention. Think of it as creating a team of specialized AI assistants that can collaborate, write code, and give feedback to each other.' },
      { type: 'heading', text: 'Installation' },
      { type: 'paragraph', text: 'You can install AutoGen using pip. It\'s recommended to install it in a virtual environment.' },
      { type: 'code', language: 'bash', code: 'pip install pyautogen' },
      { type: 'heading', text: 'Core Concepts' },
      { type: 'conceptGrid' },
    ]
  },
  {
    id: 'first-agent',
    title: 'First AutoGen Agent',
    emoji: '💬',
    content: [
      { type: 'heading', text: 'How Agents Converse' },
      { type: 'paragraph', text: 'The most basic AutoGen setup involves two agents: an Assistant Agent that writes code or provides information, and a User Proxy Agent that executes code or acts on behalf of a human. Click through the steps to see how they collaborate to solve a task.' },
      { type: 'agentDiagram', steps: TWO_AGENT_DIAGRAM_STEPS, agents: [Agent.User, Agent.UserProxy, Agent.Assistant] },
      { type: 'heading', text: 'Basic Two-Agent Chat Code' },
      { type: 'paragraph', text: `Here's a simple example of setting up an Assistant and a User Proxy to solve a task. This code defines the agents and starts the conversation.` },
      { type: 'code', language: 'python', code: `import autogen

# Define the LLM configuration
config_list = autogen.config_list_from_json(env_or_file="OAI_CONFIG_LIST")

# Create an Assistant Agent
assistant = autogen.AssistantAgent(
    name="assistant",
    llm_config={"config_list": config_list}
)

# Create a User Proxy Agent
user_proxy = autogen.UserProxyAgent(
    name="user_proxy",
    code_execution_config={"work_dir": "coding"}
)

# Start a chat
user_proxy.initiate_chat(
    assistant,
    message="Plot a chart of NVDA and TESLA stock price change YTD.",
)`}
    ]
  },
  {
    id: 'architecture',
    title: 'AutoGen Architecture',
    emoji: '🏗️',
    content: [
      { type: 'heading', text: 'The AutoGen Stack' },
      { type: 'paragraph', text: 'AutoGen is structured in layers, from the core framework to developer tools. This modular design allows for flexibility and extensibility. Interact with the diagram below to learn about each component.' },
      { type: 'architectureDiagram', components: ARCHITECTURE_COMPONENTS },
    ]
  },
  {
    id: 'agents-in-autogen',
    title: 'Agents in AutoGen',
    emoji: '🤖',
    content: [
        { type: 'heading', text: 'The Building Blocks of Conversation' },
        { type: 'paragraph', text: 'AutoGen provides several types of agents, but the most important ones are ConversableAgent, AssistantAgent, and UserProxyAgent. Understanding their roles is key to building effective multi-agent systems.'},
        { type: 'paragraph', text: '• ConversableAgent: The base class for all agents. It defines the core ability to send and receive messages.'},
        { type: 'paragraph', text: '• AssistantAgent: The default LLM-powered agent. It\'s designed to act as an AI assistant, writing code or text to solve tasks.'},
        { type: 'paragraph', text: '• UserProxyAgent: A proxy for a human. It can execute code, solicit human input, or trigger function calls.'},
        { type: 'code', language: 'python', title: 'Agent Initialization', code: AGENTS_CODE },
    ]
  },
  {
    id: 'configuring-models',
    title: 'Configuring Models for AutoGen',
    emoji: '⚙️',
    content: [
        { type: 'heading', text: 'Connecting to LLMs' },
        { type: 'paragraph', text: 'AutoGen needs to know which language model to use. This is done by providing a configuration list, often managed in a JSON file or environment variables named OAI_CONFIG_LIST.'},
        { type: 'code', language: 'json', title: 'Example OAI_CONFIG_LIST.json', code: CONFIG_MODELS_JSON },
        { type: 'paragraph', text: 'You can then load this configuration in your Python script and pass it to your agents. This method allows you to easily switch between models or use multiple models in your application.'},
        { type: 'code', language: 'python', title: 'Loading the Configuration', code: CONFIG_MODELS_PYTHON },
    ]
  },
  {
    id: 'multimodal-structured-output',
    title: 'Multimodal and Structured Output',
    emoji: '🖼️',
    content: [
        { type: 'heading', text: 'Beyond Text' },
        { type: 'paragraph', text: 'Modern agents can understand more than just text. AutoGen supports multimodal interactions, allowing agents to process images and other data types. This is typically achieved by using a multimodal model like LLaVA.'},
        { type: 'code', language: 'python', title: 'Example: Describing an Image', code: MULTIMODAL_CODE},
        { type: 'heading', text: 'Structured Output (JSON)' },
        { type: 'paragraph', text: 'You can also instruct agents to return responses in a specific format, such as JSON. This is incredibly useful for reliable data extraction and tool usage. This is often done by specifying a JSON schema in the model\'s response format settings.'},
    ]
  },
  {
    id: 'teams-in-autogen',
    title: 'Teams in AutoGen',
    emoji: '👨‍👩‍👧‍👦',
    content: [
      { type: 'heading', text: 'Collaborating with Multiple Agents' },
      { type: 'paragraph', text: 'AutoGen shines when you orchestrate a team of specialized agents. A common pattern is having a "Coder" agent and a "Critic" agent to review the code. A GroupChatManager facilitates this conversation, deciding which agent speaks next.' },
      { type: 'agentDiagram', steps: GROUP_CHAT_DIAGRAM_STEPS, agents: [Agent.UserProxy, Agent.Assistant, Agent.Critic] },
      { type: 'code', language: 'python', title: 'Group Chat Setup', code: `coder = autogen.AssistantAgent(name="Coder", ...) # The one that writes code
critic = autogen.AssistantAgent(name="Critic", system_message="You are a code critic.") # The one that reviews

# The user proxy agent that starts the conversation
user_proxy = autogen.UserProxyAgent(...)

groupchat = autogen.GroupChat(agents=[user_proxy, coder, critic], messages=[], max_round=12)
manager = autogen.GroupChatManager(groupchat=groupchat, llm_config=llm_config)

user_proxy.initiate_chat(manager, message="Find the bug in this code...")`},
    ]
  },
  {
    id: 'termination-condition',
    title: 'Termination Condition',
    emoji: '🛑',
    content: [
      { type: 'heading', text: 'Ending the Conversation' },
      { type: 'paragraph', text: 'To prevent agents from chatting indefinitely, you must define a clear termination condition. The most common way is to have an agent send the special message "TERMINATE". The User Proxy Agent can be configured to listen for this signal.' },
      { type: 'agentDiagram', steps: TERMINATION_DIAGRAM_STEPS, agents: [Agent.UserProxy, Agent.Assistant] },
      { type: 'code', language: 'python', title: 'Listening for Termination', code: `user_proxy = autogen.UserProxyAgent(
    name="user_proxy",
    human_input_mode="NEVER",
    # This lambda function checks if the message content contains "TERMINATE"
    is_termination_msg=lambda x: "TERMINATE" in x.get("content", "").upper(),
    code_execution_config={"work_dir": "coding"}
)` },
    ]
  },
  {
    id: 'human-in-the-loop',
    title: 'Human in Loop in AutoGen',
    emoji: '🙋',
    content: [
        { type: 'heading', text: 'Adding Human Oversight'},
        { type: 'paragraph', text: `For safety and control, you can configure agents to require human approval before executing any code. This is done by setting \`human_input_mode="ALWAYS"\` on the User Proxy Agent. In this mode, the agent will always ask for confirmation from the user.`},
        { type: 'agentDiagram', steps: HUMAN_INPUT_DIAGRAM_STEPS, agents: [Agent.User, Agent.UserProxy, Agent.Assistant] },
        { type: 'code', language: 'python', title: 'Code Configuration', code: `user_proxy = autogen.UserProxyAgent(
    name="user_proxy",
    human_input_mode="ALWAYS", # This line is key
    code_execution_config={"work_dir": "coding"}
)` },
    ]
  },
  {
    id: 'tools',
    title: 'Tools',
    emoji: '🛠️',
    content: [
      { type: 'heading', text: 'Giving Agents Superpowers' },
      { type: 'paragraph', text: 'You can equip agents with tools by registering Python functions. When an LLM-powered agent decides it needs to use a tool, it will generate the necessary function arguments in JSON format. A User Proxy or another agent can then execute the function and return the result.' },
      { type: 'code', language: 'python', title: 'Registering a Function as a Tool', code: TOOLS_CODE },
    ]
  },
  {
    id: 'autogen-projects',
    title: 'AutoGen Projects',
    emoji: '🧪',
    content: [
        { type: 'heading', text: 'Putting It All Together'},
        { type: 'paragraph', text: `Now it's time to see a more complex project. The editor below simulates a team of agents (a writer and a researcher) collaborating to write a blog post. Click "Run Simulation" to see the conversation unfold.`},
        { type: 'paragraph', text: `Note: This is a simulation. No code is actually executed, and no real API calls are made.`},
        { type: 'workspace', scenario: PROJECTS_SCENARIO },
    ]
  }
];

// --- Exported Data for Components ---

export const getConcepts = () => CONCEPTS;
