import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:online_tic_tac_toe/app.dart';

void main() {
  testWidgets('HomeScreen has a title and a button', (WidgetTester tester) async {
    await tester.pumpWidget(MyApp());

    expect(find.text('Tic Tac Toe'), findsOneWidget);
    expect(find.byType(ElevatedButton), findsOneWidget);
  });

  testWidgets('GameScreen displays the board', (WidgetTester tester) async {
    await tester.pumpWidget(MyApp());

    await tester.tap(find.byType(ElevatedButton));
    await tester.pumpAndSettle();

    expect(find.byType(Board), findsOneWidget);
  });
}