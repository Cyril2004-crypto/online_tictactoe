import 'package:flutter/material.dart';
import '../firebase/firebase_options.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  try {
    await initializeFirebase();
  } catch (e) {
    // Initialization failed - continue so developer can see the error in console
    debugPrint('Firebase initialization error: $e');
  }
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Online Tic Tac Toe',
      theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.blue),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Online Tic Tac Toe')),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Text('Firebase initialized (if configured).'),
            const SizedBox(height: 16),
            ElevatedButton(
              onPressed: () {
                // Replace with navigation to your lobby/game page
                Navigator.of(context).push(
                  MaterialPageRoute(builder: (_) => const GamePlaceholder()),
                );
              },
              child: const Text('Start / Join Game'),
            ),
          ],
        ),
      ),
    );
  }
}

class GamePlaceholder extends StatelessWidget {
  const GamePlaceholder({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Game')),
      body: const Center(child: Text('Game screen - implement your UI here')),
    );
  }
}