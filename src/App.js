import {
	Button,
	Container,
	Text,
	Title,
	Modal,
	TextInput,
	Group,
	Box,
	ActionIcon,
} from '@mantine/core';
import { useState, useRef, useEffect } from 'react';
import { MoonStars, Sun, Trash } from 'tabler-icons-react';

import {
	MantineProvider,
	ColorSchemeProvider,
	ColorScheme,
} from '@mantine/core';
import { useColorScheme } from '@mantine/hooks';
import { useHotkeys, useLocalStorage } from '@mantine/hooks';

export default function App() {
	const [tasks, setTasks] = useState([]);
	const [opened, setOpened] = useState(false);

	const preferredColorScheme = useColorScheme();
	const [colorScheme, setColorScheme] = useLocalStorage({
		key: 'mantine-color-scheme',
		defaultValue: 'light',
		getInitialValueInEffect: true,
	});
	const toggleColorScheme = value =>
		setColorScheme(value || (colorScheme === 'dark' ? 'light' : 'dark'));

	useHotkeys([['mod+J', () => toggleColorScheme()]]);

	const taskTitle = useRef('');
	const taskSummary = useRef('');

	function createTask() {
		setTasks([
			...tasks,
			{
				title: taskTitle.current.value,
				summary: taskSummary.current.value,
			},
		]);

		saveTasks([
			...tasks,
			{
				title: taskTitle.current.value,
				summary: taskSummary.current.value,
			},
		]);
	}

	function deleteTask(index) {
		var clonedTasks = [...tasks];

		clonedTasks.splice(index, 1);

		setTasks(clonedTasks);

		saveTasks([...clonedTasks]);
	}

	function loadTasks() {
		let loadedTasks = localStorage.getItem('tasks');

		let tasks = JSON.parse(loadedTasks);

		if (tasks) {
			setTasks(tasks);
		}
	}

	function saveTasks(tasks) {
		localStorage.setItem('tasks', JSON.stringify(tasks));
	}

	useEffect(() => {
		loadTasks();
	}, []);

	return (
		<ColorSchemeProvider
			colorScheme={colorScheme}
			toggleColorScheme={toggleColorScheme}>
			<MantineProvider
				theme={{ colorScheme, defaultRadius: 'md' }}
				withGlobalStyles
				withNormalizeCSS>
				<div className='App'>
					<Modal
						opened={opened}
						size={'sm'}
						title={'New Task'}
						withCloseButton={false}
						styles={{
							title: {
								fontWeight: 600,
								letterSpacing: '-0.01em',
							},
						}}
						onClose={() => {
							setOpened(false);
						}}
						centered>
						<TextInput
							mt={'sm'}
							ref={taskTitle}
							placeholder={'Task Title'}
							required
							label={'Title'}
						/>
						<TextInput
							ref={taskSummary}
							mt={'sm'}
							placeholder={'Task Summary'}
							label={'Summary'}
						/>
						<Group mt={'lg'} position={'right'}>
							<Button
								onClick={() => {
									setOpened(false);
								}}
								variant={'subtle'}
								color={'gray'}>
								Cancel
							</Button>
							<Button
								onClick={() => {
									createTask();
									setOpened(false);
								}}
								variant={'light'}>
								Create Task
							</Button>
						</Group>
					</Modal>
					<Container size={480} px={'md'} py={72}>
						<Group position={'apart'} mb={'xl'}>
							<Title
								order={1}
								sx={theme => ({
									fontFamily: theme.fontFamily,
									fontWeight: 600,
									letterSpacing: '-0.03em',
								})}>
								My Tasks
							</Title>
							<ActionIcon
								onClick={() => toggleColorScheme()}
								variant={'subtle'}
								color={'gray'}
								size={'lg'}>
								{colorScheme === 'dark' ? (
									<Sun size={18} />
								) : (
									<MoonStars size={18} />
								)}
							</ActionIcon>
						</Group>
						{tasks.length > 0 ? (
							tasks.map((task, index) => {
								if (task.title) {
									return (
										<Box
											key={index}
											sx={theme => {
												const dark = theme.colorScheme === 'dark';
												return {
													padding: `${theme.spacing.md}px ${theme.spacing.sm}px`,
													borderBottom: `1px solid ${
														dark ? theme.colors.dark[5] : theme.colors.gray[2]
													}`,
													borderRadius: theme.radius.sm,
													transition: 'background-color 120ms ease',
													'&:hover': {
														backgroundColor: dark
															? theme.colors.dark[6]
															: theme.colors.gray[0],
													},
													'& .task-delete': {
														opacity: 0,
														transition: 'opacity 120ms ease',
													},
													'&:hover .task-delete, & .task-delete:focus': {
														opacity: 1,
													},
													'@media (hover: none)': {
														'& .task-delete': { opacity: 1 },
													},
												};
											}}>
											<Group position={'apart'} noWrap>
												<Text weight={500}>{task.title}</Text>
												<ActionIcon
													className={'task-delete'}
													onClick={() => {
														deleteTask(index);
													}}
													color={'gray'}
													variant={'subtle'}
													size={'sm'}
													aria-label={'Delete task'}>
													<Trash size={16} />
												</ActionIcon>
											</Group>
											<Text color={'dimmed'} size={'sm'} mt={4}>
												{task.summary
													? task.summary
													: 'No summary was provided for this task'}
											</Text>
										</Box>
									);
								}
							})
						) : (
							<Text size={'sm'} mt={'md'} color={'dimmed'}>
								You have no tasks
							</Text>
						)}
						<Button
							onClick={() => {
								setOpened(true);
							}}
							fullWidth
							variant={'light'}
							mt={'xl'}>
							New Task
						</Button>
					</Container>
				</div>
			</MantineProvider>
		</ColorSchemeProvider>
	);
}
