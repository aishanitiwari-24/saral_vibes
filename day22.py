# print("Wecome To Saral Vibes!")
# print("Authentic Banarasi Collection")
# print("Our Journey reaches across India")

# saree_name="Banarasi Saree"
# saree_price=3499
# quantity= 2

# print(saree_name)
# print(saree_price)
# print(quantity)

# total_price = saree_price * quantity

# print("Total Price:")
# print(total_price)


# print(type(saree_name))
# print(type(saree_price))
# print(type(quantity))
# print(type(total_price))

# customer_name=input("Enter the name:")
# print("Welcome To Saral Vibes,")
# print(customer_name)


# quantity = int(input("Enter saree quantity: "))
# print("Quantity:")
# print(quantity)
# print(type(quantity))


# saree_price=3499
# quantity= int(input("Enter Saree Quantity: "))
# total_price= saree_price * quantity
# print("Total Price")
# print(total_price)


# saree_price= float(input("Enter the Saree Price: "))
# print(saree_price)
# print(type(saree_price))
 

# saree_available = True
# print(saree_available)
# print(type(saree_available))


# sarees=["Blue Saree" , "Pink Saree" , "Red Saree" , "Yellow Saree"]
# for saree in sarees:
#     print(saree)


# for number in range(8):
#     print("Welcome To Saral Vibes:")

# replace the old value of the item 
# sarees = ["Pink Silk Saree", "Blue Banarasi Saree", "Red Bridal Saree"]
# sarees[1] = "Green Banarasi Saree"
# print(sarees)

# append - to add new item
# sarees=["blue saree", "pink saree" , "red saree"]
# sarees.append("Yellow Saree")
# sarees.remove("red saree")
# print(sarees)


# function
# def welcome():
#     print("Welcome to Saral Vibes")
#     print("Explore")
# welcome()


# fun with parameter and argument

# def display_saree(saree_name):
#     print("Availabe Saree:", saree_name)
# display_saree("Blue Banarasi Saree") 


# def display_product(name, price):
#     print("Saree name:", name)
#     print("Saree proce:", price)
# display_product("Red Bridal Saree", 4999)


# def calculate_total(quantity,price):
#     total= price * quantity
#     return total
# bill= calculate_total(2,3499)
# print("Total bill:",bill)


# def display_price(price=2499):
#     print("Saree Price:", price)
# display_price()
# display_price(3499)


# how to implement function(keys and val together through function .item()) through dictonary
# product={
#     "name":"Blue Banarasi Saree",
#     "price": 4999,
#     "stock":5
# }
# for key,values in product.items():
#     print (key ,":", values)

# # seperate key and values to print
# for key in product.keys():
#     print(key)
# for value in product.values():
#     print(value)   


# # get() function
# print(product.get("price"))
# print(product.get("discount", 0))               #(we add 0 here s it will set the default value)


# product list using dictonary
products = [
    {
        "name": "Blue Banarasi Saree",
        "price": 3499,
        "stock": 5
    },
    {
        "name": "Pink Silk Saree",
        "price": 2499,
        "stock": 3
    },
    {
        "name": "Red Bridal Saree",
        "price": 4999,
        "stock": 2
    }
]
# print(products[1]["name"])
# print(products[2]["price"])

#for loop in dictonary 

for product in products:
    print("Saree:", product["name"])
    print("Price:", product["price"])
    print()

# for cal
total = 0
for product in products:
    total = total + product["price"]
print("Total Product Value:", total)