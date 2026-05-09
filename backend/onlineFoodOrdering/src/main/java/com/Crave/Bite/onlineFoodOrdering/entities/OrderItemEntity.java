package com.Crave.Bite.onlineFoodOrdering.entities;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "order_id")
    private OrderEntity order;

    @ManyToOne
    @JoinColumn(name = "food_item_id")
    private FoodItemEntity foodItem;

    @Column(nullable = false)
    private Integer quantity;

\    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal priceAtOrder;
}
