import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

class EvCard extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry padding;

  const EvCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(24),
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;

    return Container(
      padding: padding,
      decoration: BoxDecoration(
        color: theme.card,
        borderRadius: BorderRadius.circular(EvidentRadius.lg),
        border: Border.all(color: theme.border),
      ),
      child: child,
    );
  }
}
