// OpenClaw Mission Control - Main Application

class MissionControl {
    constructor() {
        this.initialize();
        this.setupEventListeners();
        this.startSimulation();
    }

    initialize() {
        // DOM Elements
        this.timeDisplay = document.getElementById('time-display');
        this.dateDisplay = document.getElementById('date-display');
        this.activityList = document.getElementById('activity-list');
        this.commandHistory = document.getElementById('command-history');
        this.commandField = document.getElementById('command-field');
        this.dataStreamValue = document.getElementById('data-stream-value');
        
        // Metrics
        this.cpuUsage = document.getElementById('cpu-usage');
        this.memoryUsage = document.getElementById('memory-usage');
        this.networkIO = document.getElementById('network-io');
        this.agentLoad = document.getElementById('agent-load');
        
        // State
        this.activities = [];
        this.commands = [];
        this.metrics = {
            cpu: 42,
            memory: 1.2,
            network: 45,
            agentLoad: 68
        };
        
        this.agentStatus = {
            github: 'active',
            coding: 'busy',
            research: 'idle',
            monitoring: 'active'
        };
        
        // Initialize time
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
        
        // Initialize activities
        this.generateInitialActivities();
        
        // Initialize metrics animation
        this.startMetricsAnimation();
    }

    updateTime() {
        const now = new Date();
        
        // Update time
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        this.timeDisplay.textContent = timeString;
        
        // Update date
        const dateString = now.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        }).toUpperCase();
        this.dateDisplay.textContent = dateString;
    }

    generateInitialActivities() {
        const initialActivities = [
            {
                agent: 'GitHub Agent',
                action: 'deployed website to GitHub Pages',
                time: '2 minutes ago',
                icon: 'fab fa-github',
                color: 'var(--primary)'
            },
            {
                agent: 'Coding Agent',
                action: 'optimized algorithm performance by 42%',
                time: '5 minutes ago',
                icon: 'fas fa-code',
                color: 'var(--secondary)'
            },
            {
                agent: 'Research Agent',
                action: 'completed analysis of 15 research papers',
                time: '12 minutes ago',
                icon: 'fas fa-search',
                color: 'var(--accent)'
            },
            {
                agent: 'Monitoring Agent',
                action: 'detected and resolved network latency issue',
                time: '25 minutes ago',
                icon: 'fas fa-chart-line',
                color: 'var(--success)'
            },
            {
                agent: 'System',
                action: 'performed routine maintenance and updates',
                time: '1 hour ago',
                icon: 'fas fa-server',
                color: 'var(--warning)'
            }
        ];

        initialActivities.forEach(activity => {
            this.addActivity(activity);
        });
    }

    addActivity(activity) {
        this.activities.unshift(activity);
        if (this.activities.length > 10) {
            this.activities.pop();
        }
        this.renderActivities();
    }

    renderActivities() {
        this.activityList.innerHTML = '';
        
        this.activities.forEach(activity => {
            const activityElement = document.createElement('div');
            activityElement.className = 'activity-item fade-in';
            activityElement.innerHTML = `
                <div class="activity-icon" style="color: ${activity.color}">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-header">
                        <span class="activity-agent">${activity.agent}</span>
                        <span class="activity-time">${activity.time}</span>
                    </div>
                    <div class="activity-action">${activity.action}</div>
                </div>
            `;
            this.activityList.appendChild(activityElement);
        });
    }

    startMetricsAnimation() {
        // Update metrics every 3-5 seconds
        setInterval(() => {
            this.updateMetrics();
        }, 3000 + Math.random() * 2000);
    }

    updateMetrics() {
        // Simulate realistic metric fluctuations
        this.metrics.cpu = this.clampValue(this.metrics.cpu + (Math.random() * 6 - 3), 20, 85);
        this.metrics.memory = this.clampValue(this.metrics.memory + (Math.random() * 0.2 - 0.1), 0.8, 3.5);
        this.metrics.network = this.clampValue(this.metrics.network + (Math.random() * 10 - 5), 20, 100);
        this.metrics.agentLoad = this.clampValue(this.metrics.agentLoad + (Math.random() * 8 - 4), 40, 90);
        
        // Update DOM
        this.cpuUsage.textContent = `${Math.round(this.metrics.cpu)}%`;
        this.memoryUsage.textContent = `${this.metrics.memory.toFixed(1)}/4.0 GB`;
        this.networkIO.textContent = `${Math.round(this.metrics.network)} KB/s`;
        this.agentLoad.textContent = `${Math.round(this.metrics.agentLoad)}%`;
        
        // Update graph bars
        document.querySelectorAll('.graph-bar').forEach((bar, index) => {
            const values = [this.metrics.cpu, 30, this.metrics.network / 100 * 100, this.metrics.agentLoad];
            bar.style.setProperty('--value', `${values[index]}%`);
        });
        
        // Update data stream value
        const streamStates = ['ACTIVE', 'PROCESSING', 'STREAMING', 'SYNCING'];
        this.dataStreamValue.textContent = streamStates[Math.floor(Math.random() * streamStates.length)];
        
        // Randomly generate new activity
        if (Math.random() > 0.7) {
            this.generateRandomActivity();
        }
    }

    clampValue(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    generateRandomActivity() {
        const agents = [
            { name: 'GitHub Agent', icon: 'fab fa-github', color: 'var(--primary)' },
            { name: 'Coding Agent', icon: 'fas fa-code', color: 'var(--secondary)' },
            { name: 'Research Agent', icon: 'fas fa-search', color: 'var(--accent)' },
            { name: 'Monitoring Agent', icon: 'fas fa-chart-line', color: 'var(--success)' },
            { name: 'Security Agent', icon: 'fas fa-shield-alt', color: 'var(--warning)' }
        ];
        
        const actions = [
            'committed changes to repository',
            'optimized database query',
            'analyzed user behavior patterns',
            'updated security protocols',
            'processed 142 API requests',
            'generated performance report',
            'deployed new microservice',
            'completed code review',
            'trained machine learning model',
            'monitored system health metrics'
        ];
        
        const agent = agents[Math.floor(Math.random() * agents.length)];
        const action = actions[Math.floor(Math.random() * actions.length)];
        const timeOptions = ['just now', '1 minute ago', '2 minutes ago', '3 minutes ago'];
        const time = timeOptions[Math.floor(Math.random() * timeOptions.length)];
        
        this.addActivity({
            agent: agent.name,
            action: action,
            time: time,
            icon: agent.icon,
            color: agent.color
        });
    }

    setupEventListeners() {
        // Command input
        this.commandField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.executeCommand();
            }
        });
        
        document.getElementById('btn-send-command').addEventListener('click', () => {
            this.executeCommand();
        });
        
        // Command suggestions
        document.querySelectorAll('.suggestion').forEach(suggestion => {
            suggestion.addEventListener('click', (e) => {
                this.commandField.value = e.target.textContent;
                this.commandField.focus();
            });
        });
        
        // Task queue buttons
        document.getElementById('btn-pause-queue').addEventListener('click', () => {
            this.toggleQueuePause();
        });
        
        document.getElementById('btn-clear-queue').addEventListener('click', () => {
            this.clearTaskQueue();
        });
        
        document.getElementById('btn-add-task').addEventListener('click', () => {
            this.showTaskModal();
        });
        
        // Alert button
        document.querySelector('.btn-alert').addEventListener('click', () => {
            this.showAlertModal();
        });
        
        // Fullscreen button
        document.getElementById('btn-fullscreen').addEventListener('click', () => {
            this.toggleFullscreen();
        });
        
        // Modal close buttons
        document.querySelectorAll('.modal-close').forEach(button => {
            button.addEventListener('click', () => {
                this.closeAllModals();
            });
        });
        
        // Agent workstation clicks
        document.querySelectorAll('.workstation').forEach(workstation => {
            workstation.addEventListener('click', (e) => {
                const agent = workstation.dataset.agent;
                this.showAgentDetails(agent);
            });
        });
        
        // Task node clicks
        document.querySelectorAll('.task-node').forEach(node => {
            node.addEventListener('click', (e) => {
                const taskId = node.dataset.task;
                this.showTaskDetails(taskId);
            });
        });
    }

    executeCommand() {
        const command = this.commandField.value.trim();
        if (!command) return;
        
        // Add to command history
        this.addCommandToHistory(command);
        
        // Process command
        this.processCommand(command);
        
        // Clear input
        this.commandField.value = '';
    }

    addCommandToHistory(command) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        
        const commandEntry = document.createElement('div');
        commandEntry.className = 'command-entry';
        commandEntry.innerHTML = `
            <span class="command-prompt">$</span>
            <span class="command-text">${command}</span>
            <span class="command-time">${timeString}</span>
        `;
        
        const output = this.getCommandOutput(command);
        const outputElement = document.createElement('div');
        outputElement.className = 'command-output';
        outputElement.innerHTML = output;
        
        this.commandHistory.appendChild(commandEntry);
        this.commandHistory.appendChild(outputElement);
        
        // Scroll to bottom
        this.commandHistory.scrollTop = this.commandHistory.scrollHeight;
    }

    getCommandOutput(command) {
        const cmd = command.toLowerCase();
        let output = '';
        
        if (cmd.includes('status')) {
            output = `
                <div class="output-line">SYSTEM STATUS: ONLINE</div>
                <div class="output-line">ACTIVE AGENTS: 8</div>
                <div class="output-line">CPU: ${Math.round(this.metrics.cpu)}% | MEM: ${this.metrics.memory.toFixed(1)}GB</div>
                <div class="output-line">NETWORK: ${Math.round(this.metrics.network)} KB/s</div>
                <div class="output-line">AGENT LOAD: ${Math.round(this.metrics.agentLoad)}%</div>
            `;
        } else if (cmd.includes('agent list')) {
            output = `
                <div class="output-line">ACTIVE AGENTS:</div>
                <div class="output-line">  • GitHub Agent (ACTIVE)</div>
                <div class="output-line">  • Coding Agent (BUSY)</div>
                <div class="output-line">  • Research Agent (IDLE)</div>
                <div class="output-line">  • Monitoring Agent (ACTIVE)</div>
                <div class="output-line">  • Security Agent (ACTIVE)</div>
                <div class="output-line">  • Deployment Agent (IDLE)</div>
                <div class="output-line">  • Analysis Agent (ACTIVE)</div>
                <div class="output-line">  • Communication Agent (ACTIVE)</div>
            `;
        } else if (cmd.includes('deploy')) {
            output = `
                <div class="output-line">INITIATING DEPLOYMENT SEQUENCE...</div>
                <div class="output-line">✓ Building artifacts</div>
                <div class="output-line">✓ Running tests</div>
                <div class="output-line">✓ Deploying to production</div>
                <div class="output-line">✓ Verifying deployment</div>
                <div class="output-line">DEPLOYMENT COMPLETE</div>
            `;
        } else if (cmd.includes('monitor')) {
            output = `
                <div class="output-line">MONITORING DATA:</div>
                <div class="output-line">  • System Uptime: 99.9%</div>
                <div class="output-line">  • Response Time: 142ms avg</div>
                <div class="output-line">  • Error Rate: 0.3%</div>
                <div class="output-line">  • Active Connections: 42</div>
                <div class="output-line">  • Data Processed: 2.4TB</div>
            `;
        } else if (cmd.includes('help')) {
            output = `
                <div class="output-line">AVAILABLE COMMANDS:</div>
                <div class="output-line">  • status - Show system status</div>
                <div class="output-line">  • agent list - List all agents</div>
                <div class="output-line">  • deploy - Initiate deployment</div>
                <div class="output-line">  • monitor - Show monitoring data</div>
                <div class="output-line">  • clear - Clear command history</div>
                <div class="output-line">  • help - Show this help</div>
            `;
        } else if (cmd.includes('clear')) {
            this.commandHistory.innerHTML = '';
            output = '<div class="output-line">Command history cleared</div>';
        } else {
            output = `
                <div class="output-line">Unknown command: ${command}</div>
                <div class="output-line">Type 'help' for available commands</div>
            `;
        }
        
        return output;
    }

    processCommand(command) {
        // Simulate processing delay
        setTimeout(() => {
            // Add activity for command execution
            this.addActivity({
                agent: 'Command Center',
                action: `executed command: ${command}`,
                time: 'just now',
                icon: 'fas fa-terminal',
                color: 'var(--primary)'
            });
        }, 500);
    }

    toggleQueuePause() {
        const button = document.getElementById('btn-pause-queue');
        const isPaused = button.classList.contains('paused');
        
        if (isPaused) {
            button.classList.remove('paused');
            button.innerHTML = '<i class="fas fa-pause"></i> PAUSE';
            this.resumeQueue();
        } else {
            button.classList.add('paused');
            button.innerHTML = '<i class="fas fa-play"></i> RESUME';
            this.pauseQueue();
        }
    }

    pauseQueue() {
        document.querySelectorAll('.flow-particle').forEach(particle => {
            particle.style.animationPlayState = 'paused';
        });
        
        this.addActivity({
            agent: 'System',
            action: 'paused task queue processing',
            time: 'just now',
            icon: 'fas fa-pause',
            color: 'var(--warning)'
        });
    }

    resumeQueue() {
        document.querySelectorAll('.flow-particle').forEach(particle => {
            particle.style.animationPlayState = 'running';
        });
        
        this.addActivity({
            agent: 'System',
            action: 'resumed task queue processing',
            time: 'just now',
            icon: 'fas fa-play',
            color: 'var(--success)'
        });
    }

    clearTaskQueue() {
        const taskNodes = document.querySelectorAll('.task-node');
        taskNodes.forEach(node => {
            node.classList.add('fade-out');
            setTimeout(() => {
                node.remove();
            }, 500);
        });
        
        this.addActivity({
            agent: 'System',
            action: 'cleared all tasks from queue',
            time: 'just now',
            icon: 'fas fa-trash',
            color: 'var(--danger)'
        });
        
        // Re-add tasks after delay
        setTimeout(() => {
            this.regenerateTaskQueue();
        }, 1000);
    }

    regenerateTaskQueue() {
        const queueLine = document.querySelector('.queue-line');
        const tasks = [
            { icon: 'fas fa-code', label: 'Code Review' },
            { icon: 'fas fa-database', label: 'Data Analysis' },
            { icon: 'fas fa-search', label: 'Web Research' },
            { icon: 'fas fa-chart-line', label: 'Monitoring' }
        ];
        
        tasks.forEach((task, index) => {
            const taskNode = document.createElement('div');
            taskNode.className = 'task-node fade-in';
            taskNode.dataset.task = index + 1;
            taskNode.style.animationDelay = `${index * 0.2}s`;
            taskNode.innerHTML = `
                <div class="task-icon"><i class="${task.icon}"></i></div>
                <div class="task-label">${task.label}</div>
            `;
            
            taskNode.addEventListener('click', () => {
                this.showTaskDetails(index + 1);
            });
            
            queueLine.appendChild(taskNode);
        });
    }

    showTaskModal() {
        document.getElementById('task-modal').classList.add('active');
    }

    showAlertModal() {
        document.getElementById('alert-modal').classList.add('active');
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    showAgentDetails(agent) {
        const agentNames = {
            github: 'GitHub Agent',
            coding: 'Coding Agent',
            research: 'Research Agent',
            monitoring: 'Monitoring Agent'
        };
        
        const status = this.agentStatus[agent];
        const statusColors = {
            active: 'var(--success)',
            busy: 'var(--warning)',
            idle: 'var(--text-secondary)'
        };
        
        // Create agent detail modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-robot"></i> ${agentNames[agent]} DETAILS</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="agent-detail">
                        <div class="detail-header">
                            <div class="detail-avatar">
                                <i class="${this.getAgentIcon(agent)}"></i>
                            </div>
                            <div class="detail-info">
                                <h4>${agentNames[agent]}</h4>
                                <div class="detail-status" style="color: ${statusColors[status]}">
                                    ${status.toUpperCase()}
                                </div>
                            </div>
                        </div>
                        <div class="detail-metrics">
                            <div class="detail-metric">
                                <span class="metric-label">Uptime</span>
                                <span class="metric-value">99.8%</span>
                            </div>
                            <div class="detail-metric">
                                <span class="metric-label">Tasks Completed</span>
                                <span class="metric-value">1,428</span>
                            </div>
                            <div class="detail-metric">
                                <span class="metric-label">Avg Response</span>
                                <span class="metric-value">142ms</span>
                            </div>
                            <div class="detail-metric">
                                <span class="metric-label">Success Rate</span>
                                <span class="metric-value">98.7%</span>
                            </div>
                        </div>
                        <div class="detail-actions">
                            <button class="btn-detail" onclick="missionControl.restartAgent('${agent}')">
                                <i class="fas fa-redo"></i> Restart
                            </button>
                            <button class="btn-detail" onclick="missionControl.updateAgent('${agent}')">
                                <i class="fas fa-download"></i> Update
                            </button>
                            <button class="btn-detail danger" onclick="missionControl.stopAgent('${agent}')">
                                <i class="fas fa-stop"></i> Stop
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add close event
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        this.addActivity({
            agent: 'System',
            action: `viewed details for ${agentNames[agent]}`,
            time: 'just now',
            icon: 'fas fa-info-circle',
            color: 'var(--secondary)'
        });
    }

    getAgentIcon(agent) {
        const icons = {
            github: 'fab fa-github',
            coding: 'fas fa-code',
            research: 'fas fa-search',
            monitoring: 'fas fa-chart-line'
        };
        return icons[agent];
    }

    restartAgent(agent) {
        const agentNames = {
            github: 'GitHub Agent',
            coding: 'Coding Agent',
            research: 'Research Agent',
            monitoring: 'Monitoring Agent'
        };
        
        this.agentStatus[agent] = 'busy';
        
        setTimeout(() => {
            this.agentStatus[agent] = 'active';
            this.addActivity({
                agent: 'System',
                action: `restarted ${agentNames[agent]}`,
                time: 'just now',
                icon: 'fas fa-redo',
                color: 'var(--success)'
            });
        }, 2000);
        
        this.closeAllModals();
    }

    updateAgent(agent) {
        const agentNames = {
            github: 'GitHub Agent',
            coding: 'Coding Agent',
            research: 'Research Agent',
            monitoring: 'Monitoring Agent'
        };
        
        this.addActivity({
            agent: 'System',
            action: `initiated update for ${agentNames[agent]}`,
            time: 'just now',
            icon: 'fas fa-download',
            color: 'var(--secondary)'
        });
        
        this.closeAllModals();
    }

    stopAgent(agent) {
        const agentNames = {
            github: 'GitHub Agent',
            coding: 'Coding Agent',
            research: 'Research Agent',
            monitoring: 'Monitoring Agent'
        };
        
        this.agentStatus[agent] = 'idle';
        
        this.addActivity({
            agent: 'System',
            action: `stopped ${agentNames[agent]}`,
            time: 'just now',
            icon: 'fas fa-stop',
            color: 'var(--danger)'
        });
        
        this.closeAllModals();
    }

    showTaskDetails(taskId) {
        const taskNames = {
            1: 'Code Review',
            2: 'Data Analysis',
            3: 'Web Research',
            4: 'Monitoring'
        };
        
        const taskIcons = {
            1: 'fas fa-code',
            2: 'fas fa-database',
            3: 'fas fa-search',
            4: 'fas fa-chart-line'
        };
        
        // Create task detail modal
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="${taskIcons[taskId]}"></i> TASK DETAILS</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="task-detail">
                        <h4>${taskNames[taskId]}</h4>
                        <div class="task-info">
                            <div class="info-item">
                                <span class="info-label">Status:</span>
                                <span class="info-value queued">QUEUED</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">Priority:</span>
                                <span class="info-value medium">MEDIUM</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">Assigned To:</span>
                                <span class="info-value">Coding Agent</span>
                            </div>
                            <div class="info-item">
                                <span class="info-label">Estimated Time:</span>
                                <span class="info-value">15 minutes</span>
                            </div>
                        </div>
                        <div class="task-progress">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 30%"></div>
                            </div>
                            <div class="progress-label">30% Complete</div>
                        </div>
                        <div class="task-actions">
                            <button class="btn-task" onclick="missionControl.prioritizeTask(${taskId})">
                                <i class="fas fa-arrow-up"></i> Prioritize
                            </button>
                            <button class="btn-task" onclick="missionControl.reassignTask(${taskId})">
                                <i class="fas fa-exchange-alt"></i> Reassign
                            </button>
                            <button class="btn-task danger" onclick="missionControl.cancelTask(${taskId})">
                                <i class="fas fa-times"></i> Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add close event
        modal.querySelector('.modal-close').addEventListener('click', () => {
            modal.remove();
        });
        
        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    prioritizeTask(taskId) {
        this.addActivity({
            agent: 'System',
            action: `prioritized task #${taskId}`,
            time: 'just now',
            icon: 'fas fa-arrow-up',
            color: 'var(--warning)'
        });
        
        this.closeAllModals();
    }

    reassignTask(taskId) {
        this.addActivity({
            agent: 'System',
            action: `reassigned task #${taskId}`,
            time: 'just now',
            icon: 'fas fa-exchange-alt',
            color: 'var(--secondary)'
        });
        
        this.closeAllModals();
    }

    cancelTask(taskId) {
        this.addActivity({
            agent: 'System',
            action: `cancelled task #${taskId}`,
            time: 'just now',
            icon: 'fas fa-times',
            color: 'var(--danger)'
        });
        
        this.closeAllModals();
    }

    toggleFullscreen() {
        const elem = document.documentElement;
        
        if (!document.fullscreenElement) {
            if (elem.requestFullscreen) {
                elem.requestFullscreen();
            } else if (elem.webkitRequestFullscreen) {
                elem.webkitRequestFullscreen();
            } else if (elem.msRequestFullscreen) {
                elem.msRequestFullscreen();
            }
            
            this.addActivity({
                agent: 'System',
                action: 'entered fullscreen mode',
                time: 'just now',
                icon: 'fas fa-expand',
                color: 'var(--primary)'
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
            
            this.addActivity({
                agent: 'System',
                action: 'exited fullscreen mode',
                time: 'just now',
                icon: 'fas fa-compress',
                color: 'var(--primary)'
            });
        }
    }

    startSimulation() {
        // Start all animations
        this.startMetricsAnimation();
        
        // Add periodic activities
        setInterval(() => {
            if (Math.random() > 0.6) {
                this.generateRandomActivity();
            }
        }, 8000);
        
        // Randomly change agent statuses
        setInterval(() => {
            this.randomizeAgentStatuses();
        }, 15000);
        
        // Update alert count
        setInterval(() => {
            this.updateAlertCount();
        }, 30000);
    }

    randomizeAgentStatuses() {
        const agents = ['github', 'coding', 'research', 'monitoring'];
        const statuses = ['active', 'busy', 'idle'];
        
        agents.forEach(agent => {
            if (Math.random() > 0.7) {
                const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
                if (newStatus !== this.agentStatus[agent]) {
                    this.agentStatus[agent] = newStatus;
                    
                    // Update workstation display
                    const workstation = document.querySelector(`.workstation[data-agent="${agent}"]`);
                    if (workstation) {
                        const statusElement = workstation.querySelector('.agent-status');
                        statusElement.textContent = newStatus.toUpperCase();
                        statusElement.className = `agent-status ${newStatus}`;
                    }
                }
            }
        });
    }

    updateAlertCount() {
        const alertCount = Math.floor(Math.random() * 5);
        const alertElement = document.querySelector('.alert-count');
        
        if (alertCount > 0) {
            alertElement.textContent = alertCount;
            alertElement.style.display = 'flex';
        } else {
            alertElement.style.display = 'none';
        }
    }
}

// Initialize Mission Control
const missionControl = new MissionControl();

// Add CSS for additional styles
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    .activity-item {
        display: flex;
        gap: 1rem;
        padding: 1rem;
        background-color: var(--bg-card);
        border-radius: 8px;
        margin-bottom: 0.5rem;
        border-left: 3px solid;
        animation: slideIn 0.3s ease;
    }
    
    .activity-icon {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
    }
    
    .activity-content {
        flex: 1;
    }
    
    .activity-header {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.3rem;
    }
    
    .activity-agent {
        font-weight: 600;
        color: var(--text-primary);
    }
    
    .activity-time {
        font-size: 0.8rem;
        color: var(--text-muted);
    }
    
    .activity-action {
        color: var(--text-secondary);
        font-size: 0.9rem;
    }
    
    .agent-detail .detail-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .detail-avatar {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background-color: var(--secondary);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 2rem;
        color: white;
    }
    
    .detail-info h4 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
    }
    
    .detail-status {
        font-family: 'Roboto Mono', monospace;
        font-weight: 600;
        font-size: 0.9rem;
    }
    
    .detail-metrics {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 2rem;
    }
    
    .detail-metric {
        background-color: var(--bg-card);
        padding: 1rem;
        border-radius: 8px;
        text-align: center;
    }
    
    .metric-label {
        display: block;
        font-size: 0.8rem;
        color: var(--text-secondary);
        margin-bottom: 0.3rem;
    }
    
    .metric-value {
        display: block;
        font-family: 'Roboto Mono', monospace;
        font-size: 1.2rem;
        font-weight: 600;
        color: var(--primary);
    }
    
    .detail-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
    }
    
    .btn-detail {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 6px;
        background-color: var(--bg-card);
        color: var(--text-primary);
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Inter', sans-serif;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .btn-detail:hover {
        transform: translateY(-2px);
        box-shadow: var(--glow-primary);
    }
    
    .btn-detail.danger {
        background-color: var(--danger);
        color: white;
    }
    
    .task-detail h4 {
        font-size: 1.5rem;
        margin-bottom: 1.5rem;
        color: var(--primary);
    }
    
    .task-info {
        margin-bottom: 2rem;
    }
    
    .info-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.8rem;
        padding-bottom: 0.8rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .info-label {
        color: var(--text-secondary);
    }
    
    .info-value {
        font-weight: 600;
        font-family: 'Roboto Mono', monospace;
    }
    
    .info-value.queued {
        color: var(--warning);
    }
    
    .info-value.medium {
        color: var(--secondary);
    }
    
    .task-progress {
        margin-bottom: 2rem;
    }
    
    .progress-bar {
        height: 8px;
        background-color: rgba(255, 255, 255, 0.1);
        border-radius: 4px;
        overflow: hidden;
        margin-bottom: 0.5rem;
    }
    
    .progress-fill {
        height: 100%;
        background-color: var(--primary);
        border-radius: 4px;
        transition: width 1s ease;
    }
    
    .progress-label {
        text-align: center;
        font-size: 0.9rem;
        color: var(--text-secondary);
    }
    
    .task-actions {
        display: flex;
        gap: 1rem;
        justify-content: center;
    }
    
    .btn-task {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 6px;
        background-color: var(--bg-card);
        color: var(--text-primary);
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Inter', sans-serif;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .btn-task:hover {
        transform: translateY(-2px);
        box-shadow: var(--glow-primary);
    }
    
    .btn-task.danger {
        background-color: var(--danger);
        color: white;
    }
    
    .fade-out {
        animation: fadeOut 0.5s ease forwards;
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: scale(1); }
        to { opacity: 0; transform: scale(0.8); }
    }
    
    .paused {
        background-color: var(--warning) !important;
    }
    
    /* Keyboard shortcuts help */
    .keyboard-shortcuts {
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--bg-panel);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 1rem;
        display: none;
        z-index: 1000;
    }
    
    .keyboard-shortcuts.active {
        display: block;
    }
    
    .shortcut-item {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
        font-size: 0.9rem;
    }
    
    .shortcut-key {
        background-color: var(--bg-card);
        padding: 0.2rem 0.5rem;
        border-radius: 4px;
        font-family: 'Roboto Mono', monospace;
    }
    
    .shortcut-desc {
        color: var(--text-secondary);
    }
`;
document.head.appendChild(additionalStyles);

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl + / to show keyboard shortcuts
    if (e.ctrlKey && e.key === '/') {
        e.preventDefault();
        missionControl.toggleKeyboardShortcuts();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        missionControl.closeAllModals();
    }
    
    // Ctrl + F for fullscreen
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        missionControl.toggleFullscreen();
    }
    
    // Ctrl + Q to pause/resume queue
    if (e.ctrlKey && e.key === 'q') {
        e.preventDefault();
        missionControl.toggleQueuePause();
    }
    
    // Ctrl + C to clear queue
    if (e.ctrlKey && e.key === 'c') {
        e.preventDefault();
        missionControl.clearTaskQueue();
    }
});

// Add method to toggle keyboard shortcuts
MissionControl.prototype.toggleKeyboardShortcuts = function() {
    let shortcuts = document.querySelector('.keyboard-shortcuts');
    
    if (!shortcuts) {
        shortcuts = document.createElement('div');
        shortcuts.className = 'keyboard-shortcuts';
        shortcuts.innerHTML = `
            <h4>Keyboard Shortcuts</h4>
            <div class="shortcut-item">
                <span class="shortcut-key">Ctrl + /</span>
                <span class="shortcut-desc">Show this help</span>
            </div>
            <div class="shortcut-item">
                <span class="shortcut-key">Esc</span>
                <span class="shortcut-desc">Close modals</span>
            </div>
            <div class="shortcut-item">
                <span class="shortcut-key">Ctrl + F</span>
                <span class="shortcut-desc">Toggle fullscreen</span>
            </div>
            <div class="shortcut-item">
                <span class="shortcut-key">Ctrl + Q</span>
                <span class="shortcut-desc">Pause/resume queue</span>
            </div>
            <div class="shortcut-item">
                <span class="shortcut-key">Ctrl + C</span>
                <span class="shortcut-desc">Clear task queue</span>
            </div>
        `;
        document.body.appendChild(shortcuts);
    }
    
    shortcuts.classList.toggle('active');
};

// Console greeting
console.log('%c🚀 OPENCLAW MISSION CONTROL v2.1.4 🚀', 'color: #00ff9d; font-size: 18px; font-weight: bold;');
console.log('%cSystem initialized. All agents online.', 'color: #00b8ff; font-size: 14px;');
console.log('%cType Ctrl+/ for keyboard shortcuts', 'color: #ff00aa; font-size: 12px;');